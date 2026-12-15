import { useState } from "react"
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import toast, { Toaster } from "react-hot-toast"
import NotesPage from "./pages/NotesPage.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";


export default function App() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);



  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto min-h-0 min-w-0 bg-background p-3 md:p-8">

        <TopBar setIsCreateOpen={setIsCreateOpen} />
        <NotesPage
          isCreateOpen={isCreateOpen}
          setIsCreateOpen={setIsCreateOpen}
        />
        <Toaster />
      </main>
    </div>
  );
}
