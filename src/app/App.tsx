import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { ThemeProvider } from "./context/ThemeContext";
import { PlayerProvider } from "./context/PlayerContext";

export default function App() {
  return (
    <ThemeProvider>
      <PlayerProvider>
        <RouterProvider router={router} />
      </PlayerProvider>
    </ThemeProvider>
  );
}