import { Link } from "react-router-dom";
import type { Todo } from "../types/todo";

interface Props {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (todo: Todo) => void;
}

function TodoCard({ todo, onDelete, onToggle }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-5 border">

      <div className="flex justify-between items-start">

        <div>

          <h2
            className={`text-xl font-semibold ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.title}
          </h2>

          <p className="text-gray-600 mt-2">
            {todo.description}
          </p>

        </div>

        <span
          className={`px-3 py-1 rounded-full text-sm

          ${
            todo.priority === "High"
              ? "bg-red-100 text-red-600"
              : todo.priority === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }
          `}
        >
          {todo.priority}
        </span>

      </div>

      <div className="mt-5 flex gap-3">

        <button
          onClick={() => onToggle(todo)}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          {todo.completed ? "Undo" : "Complete"}
        </button>

        <Link
          to={`/todo?id=${todo.id}`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View
        </Link>

        <button
          onClick={() => onDelete(todo.id)}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TodoCard;