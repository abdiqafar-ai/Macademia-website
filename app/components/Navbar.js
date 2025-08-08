"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [router.pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  const accent = "amber-400";

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? `bg-white/90 backdrop-blur-md shadow-md py-2`
          : `bg-transparent py-4`
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Tagline */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/logo.webp"
              alt="Macademia Logo"
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <div>
              <h1 className="text-xl font-bold text-yellow-400">Macademia</h1>
              <p className="text-xs text-black">Naturally Premium Nuts</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item, idx) => {
              const active = router.pathname === item.path;
              return (
                <Link key={item.name} href={item.path}>
                  <div
                    className="relative cursor-pointer px-1 py-2"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <span
                      className={`font-medium transition-colors duration-200 ${
                        active
                          ? `text-${accent}`
                          : scrolled
                          ? `text-gray-800`
                          : `text-white`
                      }`}
                    >
                      {item.name}
                    </span>

                    <AnimatePresence>
                      {(hoveredIndex === idx || active) && (
                        <motion.span
                          className={`absolute bottom-0 left-0 w-full h-0.5 bg-${accent} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          exit={{ width: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/20"
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Enhanced Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Background with subtle gradient and texture */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:20px_20px]"></div>
            </motion.div>

            {/* Menu Container */}
            <motion.div
              className="relative h-full w-full p-8 flex flex-col"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{
                type: "spring",
                damping: 25,
                stiffness: 300,
                mass: 0.8,
              }}
            >
              {/* Header with close button */}
              <div className="flex justify-between items-center mb-12">
                <Link
                  href="/"
                  className="flex items-center space-x-3"
                  onClick={() => setIsOpen(false)}
                >
                  <motion.div
                    initial={{ rotate: -30, scale: 0.8 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: 0.1, type: "spring" }}
                  >
                    <Image
                      src="/logo.webp"
                      alt="Macademia Logo"
                      width={60}
                      height={60}
                      className="h-14 w-14"
                    />
                  </motion.div>
                  <div>
                    <motion.h1
                      className="text-2xl font-bold text-amber-400"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 }}
                    >
                      Macademia
                    </motion.h1>
                    <motion.p
                      className="text-sm text-blue-200 mt-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.7 }}
                      transition={{ delay: 0.2 }}
                    >
                      Naturally Premium Nuts
                    </motion.p>
                  </div>
                </Link>

                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white p-3 rounded-full bg-black/20 backdrop-blur-sm"
                  aria-label="Close menu"
                  initial={{ opacity: 0, rotate: 45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.25 }}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(0,0,0,0.3)",
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </motion.button>
              </div>

              {/* Menu Items - Improved with centered text and removed chevron */}
              <div className="flex-1 flex flex-col justify-center space-y-6">
                {navItems.map((item, idx) => (
                  <Link
                    key={item.name}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                  >
                    <motion.div
                      className={`relative flex items-center justify-center text-2xl font-medium uppercase tracking-wider cursor-pointer py-4 px-6 rounded-xl ${
                        router.pathname === item.path
                          ? `bg-gradient-to-r from-amber-500/10 to-amber-600/10 text-amber-400`
                          : `text-gray-300 hover:text-white hover:bg-white/5`
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.3 + idx * 0.1,
                        type: "spring",
                        stiffness: 300,
                      }}
                      whileHover={{
                        x: 10,
                        backgroundColor: "rgba(255,255,255,0.07)",
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {/* Active indicator - centered without chevron */}
                      {router.pathname === item.path && (
                        <motion.span
                          className="absolute left-6"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-amber-400"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </motion.span>
                      )}

                      {/* Menu text - centered */}
                      <span>{item.name}</span>

                      {/* Subtle hover indicator - removed the chevron */}
                      <motion.div
                        className={`absolute inset-0 rounded-xl border-2 border-transparent pointer-events-none`}
                        whileHover={{
                          borderColor: "rgba(245, 158, 11, 0.3)",
                          transition: { duration: 0.2 },
                        }}
                      />
                    </motion.div>
                  </Link>
                ))}
              </div>

              {/* Subtle Footer */}
              <motion.div
                className="pt-8 mt-auto text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.6 }}
              >
                <p className="text-xs text-gray-400 tracking-wider">
                  PREMIUM QUALITY SINCE 2010
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
