import { createRoot } from "react-dom/client";
import {createBrowserRouter, RouterProvider, Navigate} from "react-router-dom"
import LandingLayout from "./LandingLayout/LandingLayout";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="home" replace/>
    },
    {
        path:"/home",
        element: <LandingLayout/>
    },
    // {
    //     path: "*",
    //     element: <NotFound/>
    // }
])

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)