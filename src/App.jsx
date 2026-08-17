import "./App.css";
import { RouterProvider } from "react-router";
import router from "./app/router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
  return (

    <RouterProvider router={router} />
  );
}

export default App;
