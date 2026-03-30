import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ChevronDown, Code, Share2, PenTool, Palette,
  Cpu, Smartphone, Brain, MessageSquare, Phone, MessageCircle,
  Megaphone, Vote,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const developmentServices = [
  { name: "Web Development", path: "/development/web-development", icon: Code },
  { name: "Software Development", path: "/development/software-development", icon: Cpu },
  { name: "App Development", path: "/development/app-development", icon: Smartphone },
  { name: "AI & ML", path: "/development/ai-ml", icon: Brain },
  { name: "Social Media Marketing", path: "/development/social-media-marketing", icon: Share2 },
  { name: "Content Writing", path: "/development/content-writing", icon: PenTool },
  { name: "Graphics Designer", path: "/development/graphics-designer", icon: Palette },
];

const servicesItems = [
  { name: "Bulk SMS", path: "/services/bulk-sms", icon: MessageSquare },
  { name: "Voice SMS", path: "/services/voice-sms", icon: Phone },
  { name: "WhatsApp Panel", path: "/services/whatsapp-panel", icon: MessageCircle },
  { name: "WhatsApp Marketing", path: "/services/whatsapp-marketing", icon: Megaphone },
  { name: "Digital Election Campaign", path: "/services/digital-election-campaign", icon: Vote },
];

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Development", path: "/development", hasDropdown: true, dropdownType: "development" },
  { name: "Services", path: "/services", hasDropdown: true, dropdownType: "services" },
  { name: "Clients", path: "/clients" },
  { name: "Career", path: "/career" },
  { name: "Contact", path: "/contact" },
];

// logoVisible prop: passed from Index to show/hide logo in navbar
export function Navbar({ logoVisible = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const getItems = (type) =>
    type === "development" ? developmentServices : type === "services" ? servicesItems : [];

  const isHero = location.pathname === "/" && !scrolled;

  const isActivePath = (type) =>
    type === "development"
      ? location.pathname.startsWith("/development")
      : location.pathname.startsWith("/services");

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/85 backdrop-blur-2xl border-b border-border/40 shadow-lg shadow-black/10"
            : "bg-transparent"
        } py-3`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo — left, animates in after hero scrolls away (desktop only) */}
          <div className="hidden lg:flex items-center" style={{ minWidth: logoVisible ? undefined : 0 }}>
            <AnimatePresence>
              {logoVisible && (
                <motion.div
                  key="nav-logo"
                  initial={{ opacity: 0, scale: 0.8, x: -10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link to="/" className="flex items-center shrink-0 overflow-visible">
                    <img
                      src="/hero/Logo.png"
                      alt="Izone Logo"
                      className="h-14 sm:h-16 w-auto object-contain"
                    />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Nav — pushed to right */}
          <div className="hidden lg:flex items-center gap-1 ml-auto">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.dropdownType)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActivePath(link.dropdownType)
                        ? "text-primary bg-primary/10"
                        : isHero
                        ? "text-white/85 hover:text-white hover:bg-white/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    {link.name}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        activeDropdown === link.dropdownType ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === link.dropdownType && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full right-0 mt-2 w-60 rounded-xl p-1.5 shadow-2xl border border-border/40"
                        style={{ background: "hsl(222 47% 4% / 0.97)", backdropFilter: "blur(20px)" }}
                      >
                        <Link
                          to={`/${link.dropdownType}`}
                          className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/8 transition-colors"
                        >
                          All {link.name}
                        </Link>
                        <div className="h-px bg-white/10 my-1" />
                        {getItems(link.dropdownType).map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                              location.pathname === item.path
                                ? "bg-primary/15 text-primary"
                                : "text-slate-300 hover:text-white hover:bg-white/8"
                            }`}
                          >
                            <item.icon size={15} className="text-primary shrink-0" />
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? "text-primary"
                      : isHero
                      ? "text-white/85 hover:text-white hover:bg-white/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </Link>
              )
            )}
            <div className="ml-2">
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Logo — left, always visible on mobile */}
          <div className="lg:hidden flex items-center">
            <Link to="/" className="flex items-center shrink-0">
              <img src="/hero/Logo.png" alt="Izone" className="h-20 w-auto object-contain" />
            </Link>
          </div>

          {/* Mobile Controls — right */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-muted/60 text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {isOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,85vw)] bg-background border-l border-border shadow-2xl lg:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <img src="/hero/Logo.png" alt="Izone" className="h-10 w-auto" />
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {link.hasDropdown ? (
                      <>
                        <button
                          onClick={() =>
                            setMobileDropdown(
                              mobileDropdown === link.dropdownType ? null : link.dropdownType
                            )
                          }
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                            isActivePath(link.dropdownType)
                              ? "bg-primary/10 text-primary"
                              : "text-foreground hover:bg-muted"
                          }`}
                        >
                          {link.name}
                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${
                              mobileDropdown === link.dropdownType ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileDropdown === link.dropdownType && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden ml-3 mt-1 space-y-0.5"
                            >
                              <Link
                                to={`/${link.dropdownType}`}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                              >
                                All {link.name}
                              </Link>
                              {getItems(link.dropdownType).map((item) => (
                                <Link
                                  key={item.path}
                                  to={item.path}
                                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                                    location.pathname === item.path
                                      ? "bg-primary/10 text-primary"
                                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                  }`}
                                >
                                  <item.icon size={14} className="text-primary shrink-0" />
                                  {item.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={link.path}
                        className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                          location.pathname === link.path
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
