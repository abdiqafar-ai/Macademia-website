"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const About = () => {
  // Counter animation values
  const [farmers, setFarmers] = useState(0);
  const [nuts, setNuts] = useState(0);
  const [kernels, setKernels] = useState(0);

  useEffect(() => {
    const animateCounters = () => {
      animateValue(setFarmers, 0, 800, 2000);
      animateValue(setNuts, 0, 11000, 2000);
      animateValue(setKernels, 0, 285, 2000);
    };

    const animateValue = (setter, start, end, duration) => {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        setter(value);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    };

    animateCounters();
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Floating nut elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 opacity-10"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-24 h-24 rounded-full bg-amber-400/20 blur-lg" />
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 right-1/3 opacity-10"
        animate={{
          y: [0, 15, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <div className="w-16 h-16 rounded-full bg-amber-400/20 blur-lg" />
      </motion.div>

      {/* Our Story Section */}
      <section
        id="our-story"
        className="relative py-24 bg-gradient-to-b from-white to-amber-50 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <motion.div
              className="text-center max-w-3xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span
                className="inline-block text-sm font-medium text-amber-500 tracking-widest mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                OUR STORY
              </motion.span>

              <motion.h2
                className="font-serif text-4xl md:text-5xl font-light text-gray-900 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Lorem, ipsum. <br />
                <span className="font-medium">Lorem, ipsum dolor.</span>
              </motion.h2>

              <motion.div
                className="w-20 h-0.5 bg-amber-400 mt-6 mb-12 mx-auto"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <motion.div
                className="space-y-8 text-gray-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
              >
                <motion.p
                  className="text-lg leading-relaxed pl-6 border-l-4 border-amber-400 py-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Nostrum repudiandae rerum ab assumenda distinctio quo alias
                  totam quisquam harum laboriosam autem adipisci, quasi nam
                  numquam deleniti sequi velit. Libero, assumenda.
                </motion.p>

                <motion.p
                  className="text-lg leading-relaxed pl-6 border-l-4 border-amber-400 py-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Nostrum repudiandae rerum ab assumenda distinctio quo alias
                  totam quisquam harum laboriosam autem adipisci, quasi nam
                  numquam deleniti sequi velit. Libero, assumenda.
                </motion.p>

                <motion.div
                  className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  {[
                    {
                      title: "lorem ipsum",
                      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                    },
                    {
                      title: "lorem ipsum dolor",
                      desc: "lorem ipsum dolor sit amet consectetur adipisicing elit.",
                    },
                    {
                      title: "lorem ipsum dolor sit amet",
                      desc: "lorem ipsum dolor sit amet consectetur adipisicing elit.",
                    },
                    {
                      title: "lorem ipsum dolor",
                      desc: "lorem ipsum dolor sit amet consectetur adipisicing elit.",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start pl-6 border-l-2 border-amber-300 py-1"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <div className="flex-shrink-0 mr-4 mt-1 text-amber-500">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Signature */}
              <motion.div
                className="mt-12 flex items-center pl-6 border-l-4 border-amber-400 py-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                <div className="mr-4">
                  <div className="w-16 h-0.5 bg-amber-400 mb-1"></div>
                </div>
                <div>
                  <p className="text-gray-900 font-medium">Lorem, ipsum.</p>
                  <p className="text-sm text-gray-600">
                    Lorem ipsum dolor sit.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="relative py-24 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center">
            <motion.div
              className="text-center max-w-3xl mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span
                className="inline-block text-sm font-medium text-amber-500 tracking-widest mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                OUR MISSION
              </motion.span>

              <motion.h2
                className="font-serif text-4xl md:text-5xl font-light text-gray-900 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Lorem, ipsum, <br />
                <span className="font-medium">Lorem, ipsum dolor.</span>
              </motion.h2>

              <motion.div
                className="w-20 h-0.5 bg-amber-400 mt-6 mb-12 mx-auto"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <motion.div
                className="space-y-8 text-gray-700"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
              >
                <motion.p
                  className="text-lg leading-relaxed pl-6 border-l-4 border-amber-400 py-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Molestiae ut ipsam id vero soluta consequatur quam facere
                  minima, accusamus autem.
                </motion.p>

                <motion.p
                  className="text-lg leading-relaxed pl-6 border-l-4 border-amber-400 py-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Commodi dicta doloremque minima nihil eaque, modi fugit
                  assumenda. Nemo accusamus dolorem repudiandae odit tempora!
                  Reprehenderit, quia.
                </motion.p>

                <motion.div
                  className="mt-8 space-y-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  {[
                    {
                      title: "Lorem ipsum dolor sit amet",
                      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                    },
                    {
                      title: "Lorem ipsum dolor",
                      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                    },
                    {
                      title: "Lorem ipsum dolor sit amet consectetur",
                      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="pl-6 border-l-4 border-amber-300 py-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <h3 className="font-medium text-xl text-gray-900 mb-2 flex items-center">
                        <span className="mr-3 text-amber-500">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </span>
                        {item.title}
                      </h3>
                      <p className="text-gray-600 pl-9">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* More About Us Button */}
              <motion.div
                className="mt-12 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                <motion.a
                  href="/about"
                  className="inline-flex items-center px-6 py-3 border border-amber-500 text-base font-medium rounded-full text-amber-600 bg-white hover:bg-amber-50 transition-all duration-300 group"
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "#f59e0b",
                    color: "#fff",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Lorem, ipsum.</span>
                  <svg
                    className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="relative py-24 bg-white text-gray-900 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {/* Farmers Counter */}
            <motion.div
              className="p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <div className="text-5xl md:text-6xl font-serif font-bold text-amber-600 mb-3">
                  {farmers.toLocaleString()}+
                </div>
                <div className="text-xl font-medium text-gray-700">Farmers</div>
                <div className="mt-2 text-gray-500 text-sm">
                  Partner farms across 12 countries
                </div>
              </div>
            </motion.div>

            {/* Nuts Counter */}
            <motion.div
              className="p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div>
                <div className="text-5xl md:text-6xl font-serif font-bold text-amber-600 mb-3">
                  {nuts.toLocaleString()} Tonnes
                </div>
                <div className="text-xl font-medium text-gray-700">
                  Nut in Shell
                </div>
                <div className="mt-2 text-gray-500 text-sm">
                  Harvested annually with care
                </div>
              </div>
            </motion.div>

            {/* Kernels Counter */}
            <motion.div
              className="p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div>
                <div className="text-5xl md:text-6xl font-serif font-bold text-amber-600 mb-3">
                  {kernels.toLocaleString()} Tonnes
                </div>
                <div className="text-xl font-medium text-gray-700">
                  Sold Premium Kernels
                </div>
                <div className="mt-2 text-gray-500 text-sm">
                  Highest grade kernels worldwide
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
