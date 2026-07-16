import { Navigate, Route, Routes } from "react-router-dom";
import Todos from "./pages/Todos";
import TodoDetails from "./pages/TodoDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/todos" replace />} />
      <Route path="/todos" element={<Todos />} />
      <Route path="/todo" element={<TodoDetails />} />
    </Routes>
  );
}

export default App;