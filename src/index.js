import React from "react";
import { AuthProvider } from "./context/AuthContext";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import About from "./components/About.js";
import DoctorsList from "./components/DoctorsList.js";
import Appointments from "./Pages/Appointments.js";
import LoginPage from "./Pages/LoginPage.js";
import SignupPage from "./Pages/signupPage.js";
import DoctorProfile from "./Pages/DoctorProfile.js";
import { AppointmentProvider } from "./context/AppointmentContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "", element: <HomePage /> },
      { path: "login", element: <LoginPage /> },
      { path: "signup", element: <SignupPage /> },
      { path: "doctors", element: <DoctorsList /> },
      { path: "about", element: <About /> },
      { path: "appointments", element: <Appointments /> },
      { path: "doctor/:id", element: <DoctorProfile /> }, // ✅ New route
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // Inside root.render
  <React.StrictMode>
    <AuthProvider>
      <AppointmentProvider>
        {" "}
        {/* <-- Wrap here */}
        <RouterProvider router={router} />
      </AppointmentProvider>
    </AuthProvider>
  </React.StrictMode>
);
