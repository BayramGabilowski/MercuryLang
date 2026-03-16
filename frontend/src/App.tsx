import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Sidebar } from "./components/layout/Sidebar";
import { AddWord } from "./pages/AddWord";
import { MyCards } from "./pages/MyCards";
import { Practice } from "./pages/Practice";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="flex h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-3xl">
              <Routes>
                <Route path="/" element={<AddWord />} />
                <Route path="/cards" element={<MyCards />} />
                <Route path="/practice" element={<Practice />} />
              </Routes>
            </div>
          </main>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
