import Image from "next/image";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

// Update your Home component (page.js)
export default function Home() {
  return (
    <div className="relative font-sans min-h-screen w-full overflow-hidden">
      {/* Navbar should come first */}
      <Navbar />
      {/* Hero section */}
      <Hero />
    </div>
  );
}

