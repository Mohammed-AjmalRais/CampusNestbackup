"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Building, ClipboardList, LayoutDashboard, LogOut, Menu, X, Home, Search } from "lucide-react";

export default function Navbar() {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("/api/auth/session");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
          }
        }
      } catch (err) {
        console.error("Session check failed:", err);
      }
    };
    checkSession();

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setMobileMenuOpen(false);
    router.push("/");
    router.refresh();
  };

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    if (path === "/search") return pathname === "/search" || pathname.startsWith("/pgs");
    if (path === "/track") return pathname === "/track" || pathname.startsWith("/bookings") || pathname.startsWith("/checkout");
    if (path === "/partner") return pathname === "/partner";
    return false;
  };

  const isDashboardActive = () => {
    return pathname.startsWith("/admin") || pathname.startsWith("/owner");
  };

  const linkClass = (path: string) => {
    const active = isActive(path);
    const base = "text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5";
    
    if (active) {
      if (isHome && !scrolled) {
        return `${base} bg-white/20 text-pearl shadow-xs`;
      } else {
        return `${base} bg-midnight text-pearl shadow-xs`;
      }
    } else {
      if (isHome && !scrolled) {
        return `${base} text-pearl/80 hover:text-pearl hover:bg-white/10`;
      } else {
        return `${base} text-midnight/75 hover:text-midnight hover:bg-midnight/5`;
      }
    }
  };

  const dashboardLinkClass = () => {
    const active = isDashboardActive();
    const base = "text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5";
    
    if (active) {
      if (isHome && !scrolled) {
        return `${base} bg-white/20 text-pearl shadow-xs`;
      } else {
        return `${base} bg-midnight text-pearl shadow-xs`;
      }
    } else {
      if (isHome && !scrolled) {
        return `${base} text-pearl/80 hover:text-pearl hover:bg-white/10`;
      } else {
        return `${base} text-midnight/75 hover:text-midnight hover:bg-midnight/5`;
      }
    }
  };

  const mobileLinkClass = (path: string) => {
    const active = isActive(path);
    return `text-xs font-semibold py-2 px-3.5 rounded-xl flex items-center gap-2.5 transition-all duration-300 ${
      active
        ? "bg-midnight text-pearl shadow-xs"
        : "text-midnight/80 hover:text-midnight hover:bg-midnight/5"
    }`;
  };

  const mobileDashboardLinkClass = () => {
    const active = isDashboardActive();
    return `text-xs font-semibold py-2 px-3.5 rounded-xl flex items-center gap-2.5 transition-all duration-300 ${
      active
        ? "bg-midnight text-pearl shadow-xs"
        : "text-midnight/80 hover:text-midnight hover:bg-midnight/5"
    }`;
  };

  return (
    <header 
      className={`${isHome ? "fixed" : "sticky"} top-0 left-0 right-0 z-50 px-4 flex justify-center w-full transition-all duration-500 ease-out ${
        scrolled ? "pt-2 md:pt-3" : "pt-4 md:pt-5"
      }`}
    >
      <nav 
        className={`max-w-6xl transition-all duration-500 ease-out ${
          mobileMenuOpen
            ? "w-[92%] rounded-[22px]" 
            : scrolled
              ? "w-[85%] md:w-[80%] rounded-full scale-[0.98]"
              : "w-[92%] rounded-full"
        } ${
          scrolled
            ? "bg-[#FFF7E6]/95 backdrop-blur-md border border-[#102E4A]/10 shadow-lg text-midnight"
            : isHome
              ? "bg-white/10 backdrop-blur-xs border border-white/20 text-pearl shadow-xs"
              : "bg-[#FFF7E6]/90 backdrop-blur-md border border-[#102E4A]/10 shadow-md text-midnight"
        }`}
      >
        <div className={`transition-all duration-500 ease-out ${
          scrolled && !mobileMenuOpen ? "px-8 sm:px-10" : "px-6 sm:px-8"
        }`}>
          <div className={`flex justify-between items-center transition-all duration-500 ease-out ${
            scrolled && !mobileMenuOpen ? "h-14" : "h-16"
          }`}>
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <img 
                src="/logo.png" 
                alt="CampusNest Logo" 
                className={`object-contain transition-all duration-500 ease-out ${
                  scrolled && !mobileMenuOpen ? "w-10 h-10 md:w-12 md:h-12" : "w-12 h-12 md:w-14 md:h-14"
                } ${
                  isHome && !scrolled ? "brightness-0 invert" : "brightness-0"
                }`} 
              />
              <span className="text-xl font-sans font-bold tracking-tight">
                CampusNest
              </span>
              <span className={`text-[9px] font-extrabold tracking-wider uppercase px-2 py-0.5 rounded-full transition-all duration-300 ${
                isHome && !scrolled ? "bg-white/20 text-white" : "bg-midnight/10 text-midnight"
              }`}>
                Tier 2 & 3
              </span>
            </Link>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-1.5 lg:space-x-2">
              <Link href="/" className={linkClass("/")}>
                Home
              </Link>
              <Link href="/search?query=" className={linkClass("/search")}>
                Search PG
              </Link>
              <Link href="/track" className={linkClass("/track")}>
                <ClipboardList className="w-3.5 h-3.5" />
                <span>Track Booking</span>
              </Link>
              <Link href="/partner" className={linkClass("/partner")}>
                <Building className="w-3.5 h-3.5" />
                <span>Register PG</span>
              </Link>

              {user ? (
                <div className="flex items-center space-x-1.5 lg:space-x-2">
                  <Link
                    href={user.role === "admin" ? "/admin" : "/owner/dashboard"}
                    className={dashboardLinkClass()}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>{user.role === "admin" ? "Admin Portal" : "Dashboard"}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-xs font-semibold text-red-600 hover:text-red-800 hover:bg-red-600/5 px-3.5 py-1.5 rounded-full transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-xs font-semibold rounded-full text-pearl bg-midnight hover:bg-midnight-light transition-all shadow-sm cursor-pointer ml-2"
                >
                  Owner Login
                </Link>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="hover:opacity-80 focus:outline-none p-2 cursor-pointer"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div 
            className="md:hidden border-t border-beige/20 rounded-b-[22px] shadow-lg"
            style={isHome ? {
              background: "rgba(255, 255, 255, 0.22)",
              backdropFilter: "blur(20px) saturate(130%)",
              WebkitBackdropFilter: "blur(20px) saturate(130%)"
            } : {
              background: "rgba(255, 247, 230, 0.95)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)"
            }}
          >
            <div className="px-3 pt-3 pb-5 space-y-1.5 flex flex-col">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass("/")}
              >
                <Home className="w-4 h-4 shrink-0" />
                <span>Home</span>
              </Link>
              <Link
                href="/search?query="
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass("/search")}
              >
                <Search className="w-4 h-4 shrink-0" />
                <span>Search PG</span>
              </Link>
              <Link
                href="/track"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass("/track")}
              >
                <ClipboardList className="w-4 h-4 shrink-0" />
                <span>Track Booking</span>
              </Link>
              <Link
                href="/partner"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass("/partner")}
              >
                <Building className="w-4 h-4 shrink-0" />
                <span>Register PG</span>
              </Link>

              {user ? (
                <>
                  <Link
                    href={user.role === "admin" ? "/admin" : "/owner/dashboard"}
                    onClick={() => setMobileMenuOpen(false)}
                    className={mobileDashboardLinkClass()}
                  >
                    <LayoutDashboard className="w-4 h-4 shrink-0" />
                    <span>{user.role === "admin" ? "Admin Portal" : "My Dashboard"}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-left text-xs font-semibold text-red-600 hover:bg-red-600/5 py-2 px-3.5 rounded-xl cursor-pointer flex items-center gap-2.5 transition-all duration-300"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    <span>Logout ({user.name})</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold rounded-full text-pearl bg-midnight hover:bg-midnight-light shadow-sm cursor-pointer mt-2"
                >
                  Owner Login
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
