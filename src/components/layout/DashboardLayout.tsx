import { FC, PropsWithChildren, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Menu } from "lucide-react";
import { AuthGuard } from "@/guards/AuthGuard";

export const DashboardLayout: FC<PropsWithChildren> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-slate-50/50">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        {/* Main Content Area */}
        <div className="lg:ml-64 min-h-screen flex flex-col">
          
          {/* Mobile Header (nur sichtbar auf Mobile für Menu-Toggle) */}
          <header className="lg:hidden h-16 bg-white border-b border-slate-100 flex items-center px-4 sticky top-0 z-30">
            <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
                <Menu className="w-6 h-6" />
            </button>
            <span className="ml-4 font-bold text-gk-dark">Dashboard</span>
          </header>

          <main className="flex-1 p-6 md:p-8 max-w-[1600px] w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
};