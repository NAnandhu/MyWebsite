
import React from "react";
import { FiDownload, FiArrowUpRight } from "react-icons/fi";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import PageMotion from "../Animation/PageMotion";
import ProfilePic from "../../assets/Image/ProfilePics.png";
import QuickStatusCard from "../Cards/QuickStatus";

const Hero = () => {
  return (
    <div className="mx-auto mt-20 w-full max-w-[1300px] px-4 sm:px-6 lg:mt-28">
      <PageMotion>
        <section  className="relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 px-6 py-10 shadow-2xl shadow-black/20 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:py-12">

          {/* Background glow effects */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
          />

          {/* Hero content */}
          <div className="relative z-10 min-w-0">

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Developer Portfolio
            </p>

            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl xl:text-5xl">
              Hi, I'm
              <span className="mt-2 block text-white">
                Anandhu Narayanan
              </span>
            </h1>

            <div className="mt-5 min-h-[4rem] text-2xl font-semibold leading-snug text-blue-400 sm:text-3xl xl:text-4xl">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  1800,
                  "React.js Developer",
                  1800,
                  "MERN Stack Developer",
                  1800,
                ]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
              />
            </div>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              I build responsive, user-friendly web applications
              using React.js, Node.js, and MongoDB.
            </p>

            {/* Skill badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {["React.js", "Node.js", "MongoDB"].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors duration-300 hover:border-blue-500/60 hover:text-blue-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30"
              >
                View Projects
                <FiArrowUpRight className="text-xl" />
              </a>

              <a
                href="/Anandhu-Narayanan-Resume.pdf"
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-slate-800"
              >
                Download CV
                <FiDownload className="text-lg" />
              </a>
            </div>

            {/* Quick statistics */}
            <div className="mt-8 flex flex-wrap gap-3">
              <QuickStatusCard
                value={1}
                valueSuffix="+"
                suffix="Year of Experience"
                className="w-[155px] min-h-[90px] rounded-2xl border border-slate-700 bg-slate-900/80"
                valueClassName="text-3xl font-bold text-blue-400"
                suffixClassName="text-xs font-medium text-slate-400"
              />

              <QuickStatusCard
                value={10}
                suffix="Projects"
                className="w-[155px] min-h-[90px] rounded-2xl border border-slate-700 bg-slate-900/80"
                valueClassName="text-3xl font-bold text-cyan-400"
                suffixClassName="text-xs font-medium text-slate-400"
              />
            </div>
          </div>

          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[380px] lg:max-w-[420px]"
          >
            {/* Image glow */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-500/20 blur-2xl" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-950">
              <img
                src={ProfilePic}
                alt="Anandhu Narayanan - Full Stack Developer"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />

              {/* Image label */}
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-slate-950/80 p-3 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">
                  Anandhu Narayanan
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  React.js · Node.js · MongoDB
                </p>
              </div>
            </div>
          </motion.div>

        </section>
      </PageMotion>
    </div>
  );
};

export default Hero;