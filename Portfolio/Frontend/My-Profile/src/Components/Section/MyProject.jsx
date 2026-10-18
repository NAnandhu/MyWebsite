
import React, { useState } from "react";
import ProjectCards from "../Cards/ProjectCards";
import Project from "../../assets/Image/Project.png";
import PageMotion from "../Animation/PageMotion";
import Modal from "../Modal/Modal";

const projectInfo = {
  type: "project",
  Image: Project,
  Heading: "NuoStack",
  Description: "AI-powered Document Management System",
  TechStack: ["React.js", "Tailwind CSS"],
};

const recentProjects = Array.from(
  { length: 3 },
  (_, index) => ({ ...projectInfo, id: `recent-${index}` })
);

const academyProjects = Array.from(
  { length: 6 },
  (_, index) => ({ ...projectInfo, id: `academy-${index}` })
);

const MyProject = () => {
  const [isOpen, setOpen] = useState(false);
  const [selectType, setSelectType] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setSelectType(item.type);
    setOpen(true);
  };

  const renderProjectCards = (projects) =>
    projects.map((item) => (
      <ProjectCards
        key={item.id}
        {...item}
        onClick={handleSelectItem}
        className="hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10"
      />
    ));

  return (
    <>
      <section
        id="projects"
        className="mx-auto mt-28 w-full max-w-[1300px] px-4 sm:px-6"
      >
        <PageMotion>
          <div className="rounded-3xl border border-slate-800 bg-slate-950 px-6 py-12 sm:px-10">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                  Selected Work
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                  My Projects<span className="text-blue-400">.</span>
                </h2>
              </div>

              <p className="text-sm text-slate-400">
                Explore my development work.
              </p>
            </div>

            <div className="mt-10 border-b border-slate-800 pb-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-white">
                  Recent Projects
                </h3>
                <span className="text-sm text-slate-400">
                  {recentProjects.length} projects
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
              {renderProjectCards(recentProjects)}
            </div>

            <div className="mt-12 border-b border-slate-800 pb-5">
              <h3 className="text-lg font-semibold text-white">
                Academy Projects
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
              {renderProjectCards(academyProjects)}
            </div>

          </div>
        </PageMotion>
      </section>

      <Modal
        isOpen={isOpen}
        onClose={() => setOpen(false)}
        title={
          selectType === "project"
            ? "Project Details"
            : "Details"
        }
        data={selectedItem}
      />
    </>
  );
};

export default MyProject;