import { Moon, Sun, Shield, Eye } from "lucide-react";
import { useStore, Role } from "@/store/useStore";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function TopBar() {
  const role = useStore((s) => s.role);
  const theme = useStore((s) => s.theme);
  const setRole = useStore((s) => s.setRole);
  const toggleTheme = useStore((s) => s.toggleTheme);

  return (
    <header className="h-14 flex items-center justify-between border-b border-border/50 bg-card/80 backdrop-blur-sm px-4 gap-3 sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <h1 className="text-lg font-semibold hidden sm:block tracking-tight">Finance Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <Select value={role} onValueChange={(v) => setRole(v as Role)}>
          <SelectTrigger className="w-[130px] h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">
              <span className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5" /> Admin
              </span>
            </SelectItem>
            <SelectItem value="viewer">
              <span className="flex items-center gap-2">
                <Eye className="h-3.5 w-3.5" /> Viewer
              </span>
            </SelectItem>
          </SelectContent>
        </Select>

        <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-9 w-9">
          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  );
}
