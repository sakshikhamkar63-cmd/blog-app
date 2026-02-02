import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Login from "./pages/Login";
import Register from "./pages/Register";
import EditBlog from "./pages/EditBlog";
import ViewBlog from "./pages/ViewBlog";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/edit/:id" element={<EditBlog />} />
        <Route path="/blog/:id" element={<ViewBlog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
