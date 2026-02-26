import React from "react";
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { ToastContainer } from "react-toastify";
import axiosInstance from "./api/client";
import CourseDetail from "./components/pages/CourseDetail";
import Courses from "./components/pages/Courses";
import Dashboard from "./components/pages/Dashboard";
import Home from "./components/pages/Home";
import LessonPage from "./components/pages/LessonPage";
import Login from "./components/pages/Login";
import NotFound from "./components/pages/NotFound";
import Signup from "./components/pages/Signup";
import Navigation from "./components/ui/Navigation";
import ProtectedRoute from "./components/utils/ProtectedRoute";

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance("/auth/refresh")
      .then((res) => setUser(res.data.user))
      .finally(() => setLoading(false));
  }, []);

  const handleSignup = async (formData) => {
    const res = await axiosInstance.post("/auth/signup", formData);
    setUser(res.data.user);
  };

  const handleLogin = async (formData) => {
    const res = await axiosInstance.post("/auth/login", formData);
    setUser(res.data.user);
  };

  const handleLogout = async () => {
    await axiosInstance.post("/auth/logout");
    setUser(null);
  };

  if (loading) return "Loading...";
  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Navigation user={user} handleLogout={handleLogout} />
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route element={<ProtectedRoute isAllowed={!user} />}>
              <Route
                path="/login"
                element={<Login handleLogin={handleLogin} />}
              />
              <Route
                path="/signup"
                element={<Signup handleSignup={handleSignup} />}
              />
            </Route>
            <Route path="/courses" element={<Courses />} />
            <Route
              element={
                <ProtectedRoute isAllowed={user} redirectPath="/login" />
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/courses/:courseId" element={<CourseDetail />} />
              <Route
                path="/courses/:courseId/lessons/:lessonIndex"
                element={<LessonPage />}
              />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  );
};

export default App;
