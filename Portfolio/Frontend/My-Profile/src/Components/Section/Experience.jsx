
import React from "react";
import PageMotion from "../Animation/PageMotion";

const experiences = [
  {
    role: "Software Engineer",
    company: "Comptivia Technologies India Pvt. Ltd.",
    period: "Oct 2025 – Jul 2026",
    description: "Web application development",
    points: [
      "Developed reusable React.js components for the NuoStack Document Management System (DMS).",
      "Integrated REST APIs and built responsive interfaces using React.js and Tailwind CSS.",
      "Implemented Google Single Sign-On (SSO) authentication and collaborated with backend developers.",
      "Debugged issues and contributed to feature enhancements and application improvements.",
    ],
    technologies: ["React.js", "REST APIs", "Tailwind CSS", "Google SSO"],
  },
  {
    role: "Software Engineer Intern",
    company: "Comptivia Technologies India Pvt. Ltd.",
    period: "Jul 2025 – Sep 2025",
    description: "Software testing and development",
    points: [
      "Performed functional testing on web and mobile applications and executed manual test cases.",
      "Reported defects, verified fixes, and worked with developers to improve application quality.",
      "Transitioned into development, contributing React.js UI components for the Rent Management System (RMS).",
      "Assisted with React Native UI development and MongoDB backend integration.",
    ],
    technologies: ["Manual Testing", "React.js", "React Native", "MongoDB"],
  },
];

const highlights = [
  {
    number: "01",
    title: "Career Progression",
    description: "Moved from software testing into application development.",
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Built reusable React.js components and responsive UI.",
  },
  {
    number: "03",
    title: "Authentication & APIs",
    description: "Worked on Google SSO and REST API integration.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="mx-auto mt-24 w-full max-w-[1300px] px-4 sm:px-6"
    >
      <PageMotion>
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 px-6 py-10 sm:px-10 lg:px-12">

          {/* Section heading */}
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
              Career Journey
            </p>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Experience<span className="text-blue-400">.</span>
              </h2>

              <p className="max-w-sm text-sm leading-6 text-slate-400">
                My professional journey from software testing to full-stack
                development.
              </p>
            </div>
          </div>

          {/* Experience cards */}
          <div className="space-y-5">
            {experiences.map((experience) => (
              <article
                key={experience.role}
                className="rounded-2xl border border-slate-800 border-l-2 border-l-blue-500 bg-slate-900/40 p-5 transition-colors duration-300 hover:border-blue-500/50 sm:p-7"
              >
                {/* Role and date */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-blue-300 sm:text-base">
                      {experience.company}
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      {experience.description}
                    </p>
                  </div>

                  <span className="w-fit shrink-0 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm font-medium text-slate-300">
                    {experience.period}
                  </span>
                </div>

                {/* Responsibilities */}
                <ul className="mt-6 space-y-3">
                  {experience.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <p className="text-sm leading-6 text-slate-300 sm:text-base">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Technology badges */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800 pt-5">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Career highlights */}
          <div className="mt-12">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
                At a Glance
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                Career Highlights
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {highlights.map((highlight) => (
                <div
                  key={highlight.number}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50"
                >
                  <p className="text-sm font-bold text-emerald-400">
                    {highlight.number}
                  </p>

                  <h4 className="mt-3 font-semibold text-white">
                    {highlight.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </PageMotion>
    </section>
  );
};

export default Experience;