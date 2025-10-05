import { createBrowserRouter } from "react-router";
import Home from "../layouts/Home";

const router = createBrowserRouter([
    {
        path : "/",
        element : <Home></Home>
    },
    {
        path : "/auth",
        element : <div>Auth Layout</div>
    },
    {
        path : "/news",
        element : <div>News Layout</div>
    },
    {
        path : "/*",
        element : <h2>Error</h2>
    },
])

export default router;