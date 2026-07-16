import { useState, useRef, useEffect } from "react";
import type { Todo } from "../types/todo";
import { Link } from "react-router-dom";

interface TodoCardProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (todo: Todo) => void;
  onUpdate?: (todo: Todo) => void;
}

export default function TodoCard({ todo, onDelete, onToggle, onUpdate }: TodoCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || "");
  const [editDueDate, setEditDueDate] = useState(todo.dueDate ? todo.dueDate.split('T')[0] : "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (onUpdate && (editTitle !== todo.title || editDescription !== (todo.description || "") || editDueDate !== (todo.dueDate ? todo.dueDate.split('T')[0] : ""))) {
      onUpdate({
        ...todo,
        title: editTitle.trim() || todo.title,
        description: editDescription.trim() || undefined,
        dueDate: editDueDate ? new Date(editDueDate).toISOString() : undefined,
      });
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditTitle(todo.title);
      setEditDescription(todo.description || "");
      setEditDueDate(todo.dueDate ? todo.dueDate.split('T')[0] : "");
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`group flex items-start justify-between p-4 mb-3 rounded-xl border transition-all duration-200 ${todo.completed
          ? "bg-gray-50 border-gray-200 opacity-75"
          : "bg-white border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-300"
        }`}
    >
      <div className="flex items-start gap-4 flex-1 cursor-pointer" onClick={() => { if (!isEditing) setIsExpanded(!isExpanded); }}>
        <div className="relative flex items-center justify-center mt-1">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo)}
            onClick={(e) => e.stopPropagation()}
            className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border-2 border-gray-300 transition-all checked:border-indigo-600 checked:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
          />
          <svg
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none stroke-white opacity-0 peer-checked:opacity-100 transition-opacity"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        {isEditing ? (
          <div className="flex-1 flex flex-col gap-2 my-2" onClick={(e) => e.stopPropagation()}>
            <input
              ref={inputRef}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Title"
              className="w-full text-base bg-white border border-indigo-300 rounded px-2 py-1 outline-none text-gray-700 focus:ring-2 focus:ring-indigo-500/20"
            />
            <input
              type="text"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Description (optional)"
              className="w-full text-sm bg-white border border-indigo-300 rounded px-2 py-1 outline-none text-gray-700 focus:ring-2 focus:ring-indigo-500/20"
            />
            <div className="flex gap-2">
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                onKeyDown={handleKeyDown}
                className="text-sm bg-white border border-indigo-300 rounded px-2 py-1 outline-none text-gray-700 focus:ring-2 focus:ring-indigo-500/20"
              />
              <button onClick={handleSave} className="px-3 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700">Save</button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col py-1">
            <span
              onDoubleClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
                setIsExpanded(true);
              }}
              className={`text-base select-none transition-all ${todo.completed ? "line-through text-gray-400" : "text-gray-700"
                }`}
            >
              {todo.title}
            </span>

            {isExpanded && (todo.description || todo.dueDate) && (
              <div className="mt-2 text-sm text-gray-600 flex flex-col gap-1 border-t border-gray-100 pt-2 animate-in fade-in slide-in-from-top-1">
                {todo.description && (
                  <p className="whitespace-pre-wrap">{todo.description}</p>
                )}
                {todo.dueDate && (
                  <p className="text-indigo-600 font-medium flex items-center gap-1 mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    Due: {new Date(todo.dueDate).toLocaleDateString()}
                  </p>
                )}
                <Link 
                  to={`/todo?id=${todo.id}`}
                  onClick={(e) => e.stopPropagation()} 
                  className="mt-2 inline-block text-sm text-indigo-600 hover:text-indigo-800 font-medium w-max"
                >
                  View Full Details &rarr;
                </Link>
              </div>
            )}
            {isExpanded && !todo.description && !todo.dueDate && (
              <div className="mt-2 text-sm border-t border-gray-100 pt-2 flex flex-col gap-2">
                <p className="text-gray-400 italic">No additional details</p>
                <Link 
                  to={`/todo?id=${todo.id}`}
                  onClick={(e) => e.stopPropagation()} 
                  className="inline-block text-sm text-indigo-600 hover:text-indigo-800 font-medium w-max"
                >
                  View Full Details &rarr;
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity self-start mt-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (isEditing) {
              handleSave();
            } else {
              setIsEditing(true);
            }
          }}
          className="text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 p-2 rounded-lg transition-colors focus:outline-none"
          aria-label={isEditing ? "Save task" : "Edit task"}
          title={isEditing ? "Save task" : "Edit task"}
        >
          {isEditing ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
            </svg>
          )}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(todo.id);
          }}
          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors focus:outline-none"
          aria-label="Delete task"
          title="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}