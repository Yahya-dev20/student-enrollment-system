import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Courses from "./pages/Courses";
import Enrollment from "./pages/Enrollment";
import Home from "./pages/Home";
import Students from "./pages/Students";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#ffffff",
            border: "1px solid #d9e8f5",
            color: "#172033",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.875rem",
          },
          success: { iconTheme: { primary: "#159c72", secondary: "#ffffff" } },
          error: { iconTheme: { primary: "#d64545", secondary: "#ffffff" } },
        }}
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/enrollment" element={<Enrollment />} />
      </Routes>
    </BrowserRouter>
  );
}
