
import { createHashRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import NotesLayout from "./NotesLayout";

import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import PolyglotPractice from "../pages/PolyglotPractice";


export const router = createHashRouter([

  {

    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "practice/polyglot",
        element: <PolyglotPractice />,
      },
      // Dynamic Course Route
      {
        path: "notes/:course",
        element: <NotesLayout />,
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,

  },

]); 