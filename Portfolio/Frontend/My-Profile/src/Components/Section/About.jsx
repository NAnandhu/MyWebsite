
import React from "react";
import QuickStatusCard from "../Cards/QuickStatus";
import PageMotion from "../Animation/PageMotion";
import { FiMapPin, FiCode, FiLayers, FiCheckCircle } from "react-icons/fi";

const About = () => {
  const strengths = [
    {
      icon: <FiCode />,
      title: "Frontend Development",
      description: "Reusable React components and responsive interfaces.",
    },
    {
      icon: <FiLayers />,
      title: "API Integration",
      description: "Connecting REST APIs and displaying dynamic data.",
    },
    {
      icon: <FiCheckCircle />,
      title: "Testing & Debugging",
      description: "Finding issues and improving application reliability.",
    },
  ];

  return (
    <section
      id="about"
      className="mx-auto mt-28 w-full max-w-[1300px] px-4 sm:px-6"
    >
      <PageMotion>
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 px-6 py-10 sm:px-10 lg:px-12 lg:py-12">

          {/* Section heading */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                Get to know me
              </p>

              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                About Me<span className="text-blue-400">.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-slate-400 sm:text-right">
              My background, technical focus, and approach to building web applications.
            </p>
          </div>

          {/* Main content */}
          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-slate-800 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">

            {/* Left: About and strengths */}
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                <FiMapPin className="text-blue-400" />
                Kochi, Kerala
              </div>

              <h3 className="mt-5 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                Software Engineer focused on{" "}
                <span className="text-blue-400">React.js</span> and full-stack
                development.
              </h3>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
                I have 1+ year of hands-on experience building web
                application interfaces, integrating APIs, and debugging
                applications. I work primarily with React.js and also
                have experience with Node.js, Express.js, and MongoDB.
              </p>

              <div className="mt-8">
                <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
                  What I bring
                </h4>

                <div className="space-y-3">
                  {strengths.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition-colors duration-300 hover:border-blue-500/50"
                    >
                      <span className="mt-1 text-xl text-blue-400">
                        {item.icon}
                      </span>

                      <div>
                        <h5 className="font-semibold text-white">
                          {item.title}
                        </h5>

                        <p className="mt-1 text-sm leading-6 text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Developer snapshot */}
            <aside className="flex flex-col justify-center rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                Developer Snapshot
              </p>

              <h3 className="mt-3 text-xl font-semibold text-white">
                My technical focus
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                Building practical web applications with clean UI,
                dependable API integration, and maintainable code.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Frontend
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    React.js · JavaScript · Tailwind CSS
                  </p>
                </div>

                <div className="h-px bg-slate-800" />

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Backend
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    Node.js · Express.js · REST APIs
                  </p>
                </div>

                <div className="h-px bg-slate-800" />

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Database
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    MongoDB · SQL
                  </p>
                </div>
              </div>
            </aside>
          </div>

          {/* Statistics */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-800 pt-8 sm:grid-cols-3">
            <QuickStatusCard
              value={1}
              valueSuffix="+"
              suffix="Year of Experience"
              className="min-h-[115px] w-full rounded-2xl border border-slate-800 bg-slate-900/60"
              valueClassName="text-3xl font-bold text-blue-400"
              suffixClassName="text-xs font-medium text-slate-400"
            />

            <QuickStatusCard
              value={10}
              valueSuffix="+"
              suffix="Projects"
              className="min-h-[115px] w-full rounded-2xl border border-slate-800 bg-slate-900/60"
              valueClassName="text-3xl font-bold text-cyan-400"
              suffixClassName="text-xs font-medium text-slate-400"
            />

            <QuickStatusCard
              value={20}
              valueSuffix="+"
              suffix="Skills"
              className="min-h-[115px] w-full rounded-2xl border border-slate-800 bg-slate-900/60"
              valueClassName="text-3xl font-bold text-emerald-400"
              suffixClassName="text-xs font-medium text-slate-400"
            />
          </div>

        </div>
      </PageMotion>
    </section>
  );
};

export default About;