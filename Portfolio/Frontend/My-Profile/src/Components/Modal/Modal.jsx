import React from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const Modal = ({ isOpen, onClose, title, data }) => {
  if (!isOpen || !data) return null;

  const isProject = data.type?.toLowerCase() === "project";

  const heading = data.Heading ?? data.title ?? "";
  const subheading = data.Subheading ?? data.subtitle ?? "";
  const description = data.Details ?? data.Description ?? data.Overview ?? "";
  const imageSrc = data.PreviewImage ?? data.Image ?? data.Link ?? "";
  const techStack = data.TechStack ?? data.techStack ?? [];
  const role = data.Role ?? data.MyRole ?? "";
  const contributions = data.Contributions ?? data.contributions ?? [];
  const learned = data.Learned ?? data.WhatILearned ?? [];
  const githubLink = data.GitHubLink ?? "";
  const liveLink = data.DevLink ?? data.LiveDemo ?? "";
  const score = data.Score ?? "";

  const hasTechStack = Array.isArray(techStack) && techStack.length > 0;
  const hasContributions = Array.isArray(contributions) && contributions.length > 0;
  const hasLearned = Array.isArray(learned) && learned.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[94vh] overflow-y-auto rounded-3xl border border-slate-700 bg-slate-950 shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-4">
          <div>
            <h2 className="text-xl font-semibold text-white">{title}</h2>
            {subheading && <p className="text-sm text-slate-400">{subheading}</p>}
          </div>

          <button
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition-colors hover:border-red-400 hover:text-red-400"
          >
            Close
          </button>
        </div>

        {imageSrc && (
          <div className="px-6 pt-6">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <img
                src={imageSrc}
                alt={heading || "preview"}
                className={`w-full p-3 ${
                  isProject ? "h-[260px] object-cover" : "h-[360px] object-contain"
                }`}
              />
            </div>
          </div>
        )}

        <div className="space-y-5 px-6 py-6">
          {heading && <h3 className="text-2xl font-bold text-white">{heading}</h3>}

          {description && (
            <p className="text-sm leading-7 text-slate-300">{description}</p>
          )}

          {!isProject && score !== "" && score !== null && score !== undefined && (
            <div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Score
              </h4>
              <p className="text-white">{score}</p>
            </div>
          )}

          {isProject && role && (
            <div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                My Role
              </h4>
              <p className="text-sm leading-7 text-slate-300">{role}</p>
            </div>
          )}

          {isProject && hasTechStack && (
            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {techStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {isProject && hasContributions && (
            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                My Contributions
              </h4>
              <ul className="space-y-2">
                {contributions.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isProject && hasLearned && (
            <div>
              <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                What I Learned
              </h4>
              <ul className="space-y-2">
                {learned.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isProject && (githubLink || liveLink) && (
            <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-5">
              {githubLink && (
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <FiGithub />
                  GitHub
                </a>
              )}

              {liveLink && (
                <a
                  href={liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-cyan-400"
                >
                  <FiExternalLink />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;