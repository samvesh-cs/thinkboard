import { useState } from "react"
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import toast, { Toaster } from "react-hot-toast"
import NotesPage from "./pages/NotesPage.jsx";


export default function App() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);



  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-background p-3 md:p-8">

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
