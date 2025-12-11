import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  X, 
  Search, 
  User, 
  Settings, 
  BookOpen, 
  Users, 
  Layers, 
  Bot,
  LogOut
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem("insight_current_user"));
    } catch {
      return false;
    }
  });

  const navLinks = [
    { name: "Home", path: "/", icon: null },
    { name: "Papers", path: "/papers", icon: BookOpen },
    { name: "Fields", path: "/fields", icon: Layers },
    { name: "Authors", path: "/authors", icon: Users },
    { name: "AI Assistant", path: "/ai-assistant", icon: Bot },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Listen for auth changes so navbar updates across actions
  useEffect(() => {
    const handler = () => {
      setIsLoggedIn(Boolean(localStorage.getItem("insight_current_user")));
    };
    window.addEventListener("insight:auth-changed", handler);
    const storageHandler = (e: StorageEvent) => {
      if (e.key === "insight_current_user") handler();
    };
    window.addEventListener("storage", storageHandler);
    return () => {
      window.removeEventListener("insight:auth-changed", handler);
      window.removeEventListener("storage", storageHandler);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-xl tracking-tighter">
              <div className="h-8 w-8 bg-primary flex items-center justify-center text-primary-foreground">
                <span className="text-lg">In</span>
              </div>
              <span>Insight</span>
            </a>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.path} href={link.path}>
              <a
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                  location === link.path
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground"
                )}
              >
                {link.icon && <link.icon className="h-4 w-4" />}
                {link.name}
              </a>
            </Link>
          ))}
        </div>

        {/* Desktop Actions (navbar search removed) */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link href="/profile">
                <Button variant="ghost" size="icon" className="rounded-none">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/settings">
                <Button variant="ghost" size="icon" className="rounded-none">
                  <Settings className="h-5 w-5" />
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-none text-destructive hover:text-destructive"
                onClick={() => {
                  // logout
                  try { localStorage.removeItem("insight_current_user"); } catch {}
                  setIsLoggedIn(false);
                  window.dispatchEvent(new Event("insight:auth-changed"));
                  setLocation && setLocation("/login");
                }}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <Button 
              className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => setLocation && setLocation("/login")}
            >
              Login
            </Button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
    {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background p-4 absolute w-full h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="flex flex-col gap-4">
            {/* mobile navbar search removed */}
            
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path}>
                <a
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors hover:bg-muted",
                    location === link.path
                      ? "bg-muted text-primary border-l-2 border-primary"
                      : "text-foreground"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.icon && <link.icon className="h-5 w-5" />}
                  {link.name}
                </a>
              </Link>
            ))}

            <div className="border-t border-border my-2 pt-4">
              {isLoggedIn ? (
                <div className="flex flex-col gap-2">
                  <Link href="/profile">
                    <a 
                      className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-muted"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <User className="h-5 w-5" />
                      Profile
                    </a>
                  </Link>
                  <Link href="/settings">
                    <a 
                      className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-muted"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Settings className="h-5 w-5" />
                      Settings
                    </a>
                  </Link>
                  <button 
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-destructive hover:bg-muted w-full text-left"
                    onClick={() => {
                        try { localStorage.removeItem("insight_current_user"); } catch {}
                        setIsLoggedIn(false);
                        setIsMobileMenuOpen(false);
                        window.dispatchEvent(new Event("insight:auth-changed"));
                        setLocation && setLocation("/login");
                    }}
                  >
                    <LogOut className="h-5 w-5" />
                    Logout
                  </button>
                </div>
              ) : (
                <Button 
                  className="w-full rounded-none"
                  onClick={() => {
                      setIsMobileMenuOpen(false);
                      setLocation && setLocation("/login");
                  }}
                >
                  Login
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
