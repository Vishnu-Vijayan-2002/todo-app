import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import type { Todo } from "../types/todo";
import Navbar from "../components/Navbar";

export default function TodoDetails() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const [todo, setTodo] = useState<Todo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("No Task ID provided.");
      setIsLoading(false);
      return;
    }

    const fetchTodo = async () => {
      try {
        setIsLoading(true);
        const { data } = await api.get<Todo>(`/todos/${id}`);
        setTodo(data);
      } catch (err) {
        console.error("Failed to fetch todo details:", err);
        setError("Failed to load the task. It may have been deleted.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTodo();
  }, [id]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 font-sans">
      <Navbar />
      
      <main className="max-w-3xl mx-auto px-4 py-10">
        <button 
          onClick={() => navigate("/todos")}
          className="mb-6 flex items-center text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Tasks
        </button>

        {isLoading ? (
          <div className="text-center py-20 text-gray-500">Loading details...</div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-xl border border-red-200 text-center">
            {error}
          </div>
        ) : todo ? (
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${todo.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {todo.completed ? "Completed" : "In Progress"}
              </span>
              {todo.priority && (
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 capitalize">
                  {todo.priority} Priority
                </span>
              )}
            </div>

            <h1 className={`text-3xl font-bold mb-4 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
              {todo.title}
            </h1>
            
            <div className="space-y-6 mt-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</h3>
                {todo.description ? (
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {todo.description}
                  </p>
                ) : (
                  <p className="text-gray-400 italic">No description provided.</p>
                )}
              </div>

              {todo.dueDate && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Due Date</h3>
                  <div className="flex items-center gap-2 text-indigo-700 font-medium bg-indigo-50/50 p-4 rounded-xl border border-indigo-100/50 w-max">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    {new Date(todo.dueDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
