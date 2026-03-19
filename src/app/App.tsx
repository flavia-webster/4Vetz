import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    <div className="bg-slate-200 min-h-screen flex justify-center items-center p-0 sm:p-4">
      {/* Container for mobile-first view centered on desktop */}
      <div className="w-full sm:max-w-[400px] h-[100dvh] sm:h-[850px] sm:max-h-[calc(100vh-2rem)] sm:rounded-[40px] bg-white shadow-2xl relative overflow-hidden flex flex-col sm:border-[8px] border-slate-900 ring-1 ring-slate-200">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}
