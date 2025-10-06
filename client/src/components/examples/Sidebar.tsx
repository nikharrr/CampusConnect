import Sidebar from "../Sidebar";
import { ThemeProvider } from "../ThemeProvider";
import { useState } from "react";

export default function SidebarExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <ThemeProvider>
      <div className="flex h-screen">
        <Sidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    </ThemeProvider>
  );
}
