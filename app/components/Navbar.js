"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = (useState (null));
  const router = useRouter();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [router.pathname]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <motion.div
                className="flex items-center cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image
                  src="/logo.webp"
                  alt="Macadamia Logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full"
                />
                <span className="ml-2 text-xl font-bold text-blue-600">
                  Macadamia
                </span>
              </motion.div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            {navItems.map((item, index) => (
              <Link key={item.name} href={item.path}>
                <div
                  className="relative px-1 py-2 cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <span
                    className={`relative z-10 font-medium transition-colors duration-300 ${
                      router.pathname === item.path
                        ? "text-blue-300"
                        : scrolled
                        ? "text-gray-800"
                        : "text-white"
                    }`}
                  >
                    {item.name}
                  </span>

                  {/* Animated Underline */}
                  <AnimatePresence>
                    {(hoveredIndex === index ||
                      router.pathname === item.path) && (
                      <motion.div
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        exit={{ width: 0 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.43, 0.13, 0.23, 0.96],
                        }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Decorative Wave Effect */}
                  {hoveredIndex === index && (
                    <motion.div
                      className="absolute -bottom-1 left-0 w-full h-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <svg
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                        className="w-full h-full"
                      >
                        <motion.path
                          d="M0,8 Q25,5 50,8 T100,8"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="0.8"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{
                            duration: 0.8,
                            ease: "easeOut",
                          }}
                        />
                      </svg>
                    </motion.div>
                  )}
                </div>
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Premium Gradient Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Subtle Animated Background Pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="absolute inset-0 bg-[url('/subtle-pattern.svg')] bg-repeat"></div>
            </motion.div>

            {/* Navigation content */}
            <motion.div
              className="relative z-50 flex flex-col justify-center items-center h-full"
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {/* Close button (X icon) */}
              <motion.button
                className="absolute top-6 right-6 text-gray-300 hover:text-white transition-colors p-2"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>

              {/* Logo in mobile menu */}
              <motion.div
                className="mb-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center">
                  <Image
                    src="/logo.webp"
                    alt="Macadamia Logo"
                    width={60}
                    height={60}
                    className="h-14 w-14 rounded-full"
                  />
                  <span className="ml-3 text-2xl font-bold text-blue-400">
                    Macadamia
                  </span>
                </div>
              </motion.div>

              <div className="w-full max-w-md px-4 space-y-2">
                {navItems.map((item, index) => (
                  <Link key={item.name} href={item.path}>
                    <motion.div
                      className={`py-4 text-center relative overflow-hidden ${
                        router.pathname === item.path
                          ? "text-yellow-400"
                          : "text-gray-300 hover:text-white"
                      }`}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.span
                        className="text-2xl font-medium tracking-wider uppercase relative inline-block"
                        whileHover={{ letterSpacing: "2px" }}
                        transition={{ duration: 0.3 }}
                      >
                        {item.name}
                      </motion.span>

                      {/* Animated underline for active item */}
                      {router.pathname === item.path && (
                        <motion.div
                          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-yellow-400 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 0.4 }}
                        />
                      )}

                      {/* Hover animation effect */}
                      <motion.div
                        className="absolute inset-0 bg-white/5 rounded-xl"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
