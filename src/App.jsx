import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Api from "./components/api";
import Register from "./pages/register";
import Login from "./pages/login";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/game" element={<Api />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
