
import React from "react";
import Giticon from "../../assets/Image/GitIcon.png";

const ProjectCards = ({
  type = "project",
  onClick,
  Heading,
  Description,
  Link,
  DevLink,
  Image,
  TechStack = [],
  Role,
  Learned,
  className = "",
}) => {
  const handleClick = () => {
    onClick?.({
      type,
      Heading,
      Description,
      Image,
      GitHubLink: Link,
      DevLink,
      TechStack,
      Role,
      Learned,
    });
  };

  return (
    <article
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      className={`w-[300px] h-[300px] cursor-pointer overflow-hidden rounded-xl border border-slate-700 bg-slate-900 transition-all duration-300 hover:border-blue-500/60 ${className}`}
    >
      <img
        src={Image}
        alt={Heading}
        className="h-[150px] w-full object-cover"
      />

      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-white">
          {Heading}
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          {Description}
        </p>

        <div className="mt-4 flex flex-wrap gap-4">
          {Link && (
            <a
              href={Link}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              GitHub
              <img
                src={Giticon}
                alt=""
                className="h-4 w-4 rounded-full"
              />
            </a>
          )}

          {DevLink && (
            <a
              href={DevLink}
              target="_blank"
              rel="noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="text-sm font-medium text-cyan-400 hover:text-cyan-300"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCards;