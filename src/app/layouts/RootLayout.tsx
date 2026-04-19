import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { BottomNav } from "../components/BottomNav";
import { MiniPlayer } from "../components/MiniPlayer";


export function RootLayout() {
  return (
    <div className="flex min-h-screen bg-neutral-50 dark:bg-black">
      <Sidebar />

      <div className="flex-1 lg:ml-64">
        <div className="pb-20 lg:pb-24">
          <Outlet />
        </div>

        <MiniPlayer />
        <BottomNav />
      </div>
    </div>
  );
}