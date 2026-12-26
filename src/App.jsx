import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import WriteBlog from "./pages/WriteBlog";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";

const App = () => {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/writeBlog" element={<WriteBlog />} />
                    <Route path="/blog/:id" element={<BlogDetail/>} />
                </Routes>
            </BrowserRouter>

        </>

    );
};

export default App;