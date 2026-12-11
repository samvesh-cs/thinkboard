import Sidebar from "./components/Sidebar";
import MainPage from "./pages/MainPage";

export default function App() {
  return (
     <div className="flex min-h-screen">
      <Sidebar />
      <MainPage />
    </div>
  );
}
