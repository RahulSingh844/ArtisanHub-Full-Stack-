import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import CreatorRegister from "../pages/CreatorRegister/CreatorRegister";
import NotFound from "../pages/NotFound/NotFound";
import CreatorProfile from "../pages/CreatorProfile/CreatorProfile";
import Chat from "../pages/Chat/Chat";
import FilterCreators from "../pages/Home/FilterCreator";
import CreatorDashboard from "../pages/CreatorDashboard/CreatorDashboard";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import CreatorEditProfile from "../pages/CreatorEditProfile/CreatorEditProfile";
import CreatorWorks from "../pages/CreatorWorks/CreatorWorks";
function AppRoutes() {

  return (

    <Routes>

      {/* Public Routes */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/creator/:id"
        element={<CreatorProfile />}
      />

      <Route
        path="/creators/:category"
        element={<FilterCreators />}
      />


      {/* Protected Routes */}

      <Route
        path="/creator/register"
        element={
          <ProtectedRoute>
            <CreatorRegister />
          </ProtectedRoute>
        }
      />

      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <Chat />
          </ProtectedRoute>
        }
      />


      
      <Route
        path="/creator/dashboard"
        element={
          <ProtectedRoute role="creator">
            <CreatorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/creator/edit-profile"
        element={
          <ProtectedRoute role="creator">
            <CreatorEditProfile />
          </ProtectedRoute>
        }
      />
      {/* Not Found */}

      <Route
        path="*"
        element={<NotFound />}
      />
      {/* <Route
        path="/creator/videos"
        element={
          <ProtectedRoute role="creator">
            <CreatorVideos />
          </ProtectedRoute>
        }
      /> */}
      <Route
        path="/creator/works"
        element={
          <ProtectedRoute role="creator">
            <CreatorWorks />
          </ProtectedRoute>
        }
      />
    </Routes>
    
      
  );
}

export default AppRoutes;