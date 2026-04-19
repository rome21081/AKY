import { createBrowserRouter } from "react-router-dom";
import { Home } from "./screens/Home";
import { Search } from "./screens/Search";
import { Library } from "./screens/Library";
import { Profile } from "./screens/Profile";
import { NowPlaying } from "./screens/NowPlaying";
import { Playlist } from "./screens/Playlist";

import { RootLayout } from "./layouts/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "search", element: <Search /> },
      { path: "library", element: <Library /> },
      { path: "profile", element: <Profile /> },
      { path: "playlist/:id", element: <Playlist /> },
      { path: "now-playing", element: <NowPlaying /> },
    ],
  },
]);