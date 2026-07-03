import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Printer, User, Settings, Bell, LogOut, LogIn, Sun, Moon, Monitor } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const isAdmin = user?.role === "admin";

  // Preferences: theme, notifications, compact mode, language
  type ThemeMode = "light" | "dark" | "system";
  type Language = "en" | "ta";
  const [theme, setTheme] = useState<ThemeMode>(() => (localStorage.getItem("psf_theme") as ThemeMode) || "system");
  const [notify, setNotify] = useState<boolean>(() => localStorage.getItem("psf_notify") === "1");
  const [compact, setCompact] = useState<boolean>(() => localStorage.getItem("psf_compact") === "1");
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem("psf_lang") as Language) || "en");

  // Apply theme
  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (mode: ThemeMode) => {
      const dark = mode === "dark" || (mode === "system" && mq.matches);
      root.classList.toggle("dark", dark);
    };
    apply(theme);
    localStorage.setItem("psf_theme", theme);

    if (theme === "system") {
      const handler = () => apply("system");
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }
  }, [theme]);

  // Apply compact mode
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("compact", compact);
    localStorage.setItem("psf_compact", compact ? "1" : "0");
  }, [compact]);

  const toggleNotify = () => {
    const next = !notify;
    setNotify(next);
    localStorage.setItem("psf_notify", next ? "1" : "0");
  };

  const changeLanguage = (code: Language) => {
    setLang(code);
    localStorage.setItem("psf_lang", code);
    toast({ title: "Language updated", description: code === "en" ? "English applied" : "தமிழ் தேர்ந்தெடுக்கப்பட்டது" });
  };

  // Change password dialog state
  const [pwdOpen, setPwdOpen] = useState(false);
  const [pwd, setPwd] = useState({ current: "", next: "", confirm: "" });
  const submitPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwd.current || !pwd.next) {
      toast({ title: "Missing fields", description: "Fill all fields", variant: "destructive" });
      return;
    }
    if (pwd.next !== pwd.confirm) {
      toast({ title: "Mismatch", description: "New passwords do not match", variant: "destructive" });
      return;
    }
    // TODO: call backend
    toast({ title: "Password changed", description: "Your password was updated" });
    setPwd({ current: "", next: "", confirm: "" });
    setPwdOpen(false);
  };
  
  return (
    <header className="bg-background border-b border-border shadow-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Printer className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">AutoX</h1>
            <p className="text-xs text-muted-foreground">Smart Print Center</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {isAdmin ? (
            <>
              <Link 
                to="/admin" 
                className={`text-sm font-medium transition-smooth hover:text-primary ${
                  location.pathname === "/admin" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Dashboard
              </Link>
              <Link 
                to="/admin/printers" 
                className={`text-sm font-medium transition-smooth hover:text-primary ${
                  location.pathname === "/admin/printers" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Printers
              </Link>
            </>
          ) : (
            <>
              <Link 
                to="/shops" 
                className={`text-sm font-medium transition-smooth hover:text-primary ${
                  location.pathname === "/shops" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Nearby
              </Link>
              <Link 
                to="/upload" 
                className={`text-sm font-medium transition-smooth hover:text-primary ${
                  location.pathname === "/upload" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                Upload
              </Link>
              <Link 
                to="/queue" 
                className={`text-sm font-medium transition-smooth hover:text-primary ${
                  location.pathname === "/queue" ? "text-primary" : "text-muted-foreground"
                }`}
              >
                My Queue
              </Link>
            </>
          )}
        </nav>

        {/* User Actions */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="w-4 h-4" />
          </Button>

          {/* Settings menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Settings">
                <Settings className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>Settings</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/profile">Account & Profile</Link>
              </DropdownMenuItem>
              <Dialog open={pwdOpen} onOpenChange={setPwdOpen}>
                <DialogTrigger asChild>
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Change Password</DropdownMenuItem>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Change Password</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={submitPassword} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="pwd-current">Current password</Label>
                      <Input id="pwd-current" type="password" value={pwd.current} onChange={(e) => setPwd(p => ({ ...p, current: e.target.value }))} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pwd-new">New password</Label>
                      <Input id="pwd-new" type="password" value={pwd.next} onChange={(e) => setPwd(p => ({ ...p, next: e.target.value }))} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pwd-confirm">Confirm new password</Label>
                      <Input id="pwd-confirm" type="password" value={pwd.confirm} onChange={(e) => setPwd(p => ({ ...p, confirm: e.target.value }))} required />
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setPwdOpen(false)}>Cancel</Button>
                      <Button type="submit">Update</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>

              {isAdmin && (
                <>
                  <DropdownMenuItem asChild>
                    <Link to="/admin">Admin Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/printers">Manage Printers</Link>
                  </DropdownMenuItem>
                </>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Theme</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setTheme("light")}>
                <Sun className="mr-2 h-4 w-4" /> Light {theme === "light" && <span className="ml-auto text-xs">(active)</span>}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                <Moon className="mr-2 h-4 w-4" /> Dark {theme === "dark" && <span className="ml-auto text-xs">(active)</span>}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                <Monitor className="mr-2 h-4 w-4" /> System {theme === "system" && <span className="ml-auto text-xs">(active)</span>}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={notify} onCheckedChange={toggleNotify}>
                Enable notifications
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={compact} onCheckedChange={() => setCompact((c) => !c)}>
                Compact mode
              </DropdownMenuCheckboxItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Language</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => changeLanguage("en")}>English {lang === "en" && <span className="ml-auto text-xs">(selected)</span>}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => changeLanguage("ta")}>தமிழ் {lang === "ta" && <span className="ml-auto text-xs">(தேர்ந்தெடுக்கப்பட்டது)</span>}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <>
              <Button asChild variant="outline" size="sm" className="gap-2">
                <Link to="/profile">
                  <User className="w-4 h-4" />
                  {user.name || "Profile"}
                </Link>
              </Button>
              <Button variant="ghost" size="sm" className="gap-2" onClick={() => { signOut(); navigate("/"); }}>
                <LogOut className="w-4 h-4" /> Logout
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="outline" size="sm" className="gap-2">
                <Link to="/login">
                  <LogIn className="w-4 h-4" /> Login
                </Link>
              </Button>
              <Button asChild variant="default" size="sm" className="gap-2">
                <Link to="/admin/login">
                  <LogIn className="w-4 h-4" /> Admin Login
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
