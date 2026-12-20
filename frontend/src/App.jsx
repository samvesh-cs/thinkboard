import { Routes, Route } from "react-router";

import LandingPage from "./pages/LandingPage.jsx";
import NotesLayout from "./layouts/NotesLayout.jsx";
import NotFound from "./pages/NotFound.jsx";
import { NotesProvider } from "./context/NotesContext.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route
        path="/login"
        element={
          <div className="min-h-screen bg-[#171717] text-white grid place-items-center">
            <h1 className="text-2xl font-semibold">
              Google login coming soon
            </h1>
          </div>
        }
      />

      <Route
        path="/app/*"
        element={
          <NotesProvider>
            <NotesLayout />
          </NotesProvider>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
