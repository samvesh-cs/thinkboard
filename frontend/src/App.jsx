import { Routes, Route } from "react-router";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NotesLayout from "./layouts/NotesLayout.jsx";
import NotFound from "./pages/NotFound.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import GuestRoute from "./components/GuestRoute.jsx";
import { NotesProvider } from "./context/NotesContext.jsx";
import { useAuth } from "./hooks/useAuth.js";

export default function App() {
  const { user, isAuthenticated, isAuthLoading } = useAuth();

  console.log({
    user,
    isAuthenticated,
    isAuthLoading,
  });
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route
          path="/app/*"
          element={
            <NotesProvider>
              <NotesLayout />
            </NotesProvider>
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
