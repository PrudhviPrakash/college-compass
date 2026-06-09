import { BrowserRouter, Routes, Route } from "react-router-dom";

import Colleges from "./pages/Colleges";
import CollegeDetails from "./pages/CollegeDetails";
import Compare from "./pages/Compare";
import Predictor from "./pages/Predictor";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Colleges />}
        />

        <Route
          path="/college/:id"
          element={<CollegeDetails />}
        />

        <Route
          path="/compare"
          element={<Compare />}
        />

        <Route
          path="/predictor"
          element={<Predictor />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;