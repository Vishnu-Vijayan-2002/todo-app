import { useEffect, useState, type FormEvent } from "react";
import Navbar from "../components/Navbar";
import TodoCard from "../components/TodoCard";
import api from "../services/api";
import type { Todo } from "../types/todo";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setIsLoading(true);
      const { data } = await api.get<Todo[]>("/todos");
      setTodos(data);
    } catch (error) {
      console.error("Failed to fetch todos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const title = newTodo.trim();
    if (!title) return;

    try {
      setIsSubmitting(true);
      const { data } = await api.post<Todo>("/todos", { 
        title, 
        description: newDescription.trim() || null,
        dueDate: newDueDate || null,
        completed: false 
      });
      setTodos((prev) => [data, ...prev]);
      setNewTodo("");
      setNewDescription("");
      setNewDueDate("");
      setShowDetails(false);
    } catch (error) {
      console.error("Failed to create todo:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggle = async (todoToToggle: Todo) => {
    setTodos((prev) => 
      prev.map(t => t.id === todoToToggle.id ? { ...t, completed: !t.completed } : t)
    );

    try {
      await api.put(`/todos/${todoToToggle.id}`, {
        ...todoToToggle,
        completed: !todoToToggle.completed,
      });
    } catch (error) {
      console.error("Failed to update todo:", error);
      fetchTodos();
    }
  };

  const handleUpdate = async (updatedTodo: Todo) => {
    setTodos((prev) => 
      prev.map(t => t.id === updatedTodo.id ? updatedTodo : t)
    );

    try {
      await api.put(`/todos/${updatedTodo.id}`, updatedTodo);
    } catch (error) {
      console.error("Failed to update todo:", error);
      fetchTodos();
    }
  };

  const handleDelete = async (id: number) => {
    // Optimistic UI update
    setTodos((prev) => prev.filter(t => t.id !== id));

    try {
      await api.delete(`/todos/${id}`);
    } catch (error) {
      // Revert if the API call fails
      console.error("Failed to delete todo:", error);
      fetchTodos();
    }
  };

  const completedCount = todos.filter(t => t.completed).length;

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (todo.description?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
    const matchesFilter = filter === "all" ? true : filter === "completed" ? todo.completed : !todo.completed;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900 font-sans">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Your Tasks</h1>
          <p className="text-gray-500 mt-2">
            You've completed {completedCount} out of {todos.length} tasks.
          </p>
        </div>

        <form onSubmit={handleAdd} className="mb-8 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex flex-col gap-4">
            <div className="relative flex items-center">
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                disabled={isSubmitting}
                placeholder="What needs to be done?"
                className="w-full pl-4 pr-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-lg placeholder-gray-400"
              />
            </div>
            
            {showDetails && (
              <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-top-2">
                <input
                  type="text"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  disabled={isSubmitting}
                  placeholder="Description (optional)"
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-base placeholder-gray-400"
                />
                <input
                  type="date"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-base text-gray-700"
                />
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setShowDetails(!showDetails)}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium px-2 py-1 rounded hover:bg-indigo-50 transition-colors"
              >
                {showDetails ? "- Less Details" : "+ More Details"}
              </button>
              
              <button
                type="submit"
                disabled={isSubmitting || !newTodo.trim()}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors cursor-pointer flex items-center justify-center shadow-sm font-medium"
              >
                Add Task
              </button>
            </div>
          </div>
        </form>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
            />
          </div>
          <div className="flex bg-white rounded-lg border border-gray-200 p-1 w-full sm:w-auto overflow-x-auto">
            {(["all", "active", "completed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors capitalize ${filter === f ? "bg-indigo-100 text-indigo-700" : "text-gray-500 hover:bg-gray-50"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          {isLoading ? (
            <div className="text-center py-10 text-gray-400">Loading your tasks...</div>
          ) : todos.length === 0 ? (
            <div className="text-center py-16 px-4 bg-white rounded-xl border border-dashed border-gray-300">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">No tasks yet</h3>
              <p className="text-gray-500">Add a task above to get started with your day.</p>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="text-center py-16 px-4 bg-white rounded-xl border border-dashed border-gray-300">
              <h3 className="text-lg font-medium text-gray-900 mb-1">No matching tasks</h3>
              <p className="text-gray-500">Try adjusting your search or filter.</p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onDelete={handleDelete}
                onToggle={handleToggle}
                onUpdate={handleUpdate}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}