import React from "react";
import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import Search from "./components/Search";
import Playvideo from "./components/Playvideo";

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navbar />,
      children: [
        {
          path: "/Home",
          element: <Home />,
        },
        {
          path: "/search/:searchQuery",
          element: <Search />,
        },
        {
          path: "/video/:id",
          element: <Playvideo />,
        },
      ],
    },
  ]);

  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  );
}

export default App;
