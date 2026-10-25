import React from "react";
import { FiDownload, FiArrowUpRight, FiBriefcase, FiStar } from "react-icons/fi";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import PageMotion from "../Animation/PageMotion";
import ProfilePic from "../../assets/Image/ProfilePics.png";
import QuickStatusCard from "../Cards/QuickStatus";

const Hero = () => {
  return (
    <div className="mx-auto mt-20 w-full max-w-[1300px] px-4 sm:px-6 lg:mt-28">
      <PageMotion>
        <section className="relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[28px] border border-slate-800 bg-slate-950/90 px-6 py-10 shadow-[0_30px_80px_rgba(15,23,42,0.6)] sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative z-10 min-w-0">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-200">
              <FiBriefcase className="text-sm" />
              Available for roles
            </div>

            <h1 className="text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl xl:text-5xl">
              Hi, I'm
              <span className="mt-2 block bg-gradient-to-r from-white via-slate-100 to-blue-300 bg-clip-text text-transparent">
                Anandhu Narayanan
              </span>
            </h1>

            <div className="mt-5 min-h-[4rem] text-2xl font-bold leading-snug text-blue-400 sm:text-3xl xl:text-4xl">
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
              I design and build responsive, scalable web experiences with strong UI thinking, clean architecture, and practical business impact.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['React.js', 'Node.js', 'MongoDB', 'Tailwind', 'UI/UX', 'Problem Solving'].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-sm font-medium text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/60 hover:text-blue-300"
                >
                  {skill}
                </span>
              ))}
            </div>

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

            <div className="mt-8 flex flex-wrap gap-3">
              <QuickStatusCard
                value={1}
                valueSuffix="+"
                suffix="Year Experience"
                className="w-[165px] min-h-[92px] rounded-2xl border border-slate-700 bg-slate-900/80 shadow-lg shadow-slate-950/40"
                valueClassName="text-3xl font-bold text-blue-400"
                suffixClassName="text-xs font-medium text-slate-400"
              />

              <QuickStatusCard
                value={10}
                suffix="Projects"
                className="w-[165px] min-h-[92px] rounded-2xl border border-slate-700 bg-slate-900/80 shadow-lg shadow-slate-950/40"
                valueClassName="text-3xl font-bold text-cyan-400"
                suffixClassName="text-xs font-medium text-slate-400"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative mx-auto w-full max-w-[380px] lg:max-w-[420px]"
          >
            <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-blue-500/20 via-transparent to-cyan-500/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-950 p-3 shadow-[0_20px_60px_rgba(14,116,144,0.18)]">
              <img
                src={ProfilePic}
                alt="Anandhu Narayanan - Full Stack Developer"
                className="h-full w-full rounded-[22px] object-cover transition-transform duration-700 hover:scale-[1.03]"
              />

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-slate-950/80 p-3 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">Anandhu Narayanan</p>
                    <p className="mt-1 text-xs text-slate-400">React.js • Node.js • MongoDB</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                    <FiStar className="text-base" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </PageMotion>
    </div>
  );
};

export default Hero;