import React from "react";

const Qualification = ({
  type = "Qualification",
  onClick,
  Heading,
  Subheading,
  Details,
  Score,
  Showscore = true,
  Link,
  className = "",
}) => {
  return (
    <div
      onClick={() =>
        onClick?.({
          type,
          Heading,
          Subheading,
          Details,
          Score,
          Link,
        })
      }
      className={`flex cursor-pointer flex-col gap-5 border-b border-slate-800 pb-6 md:flex-row md:items-start md:justify-between ${className}`}
    >
      <div className="flex flex-col gap-3 md:w-[calc(100%-160px)]">
        <p className="text-xl font-semibold text-white">{Heading}</p>
        <p className="text-lg font-medium text-slate-300">{Subheading}</p>
        <p className="text-base leading-7 text-slate-400">{Details}</p>

        {Showscore && Score && (
          <p className="text-sm font-medium text-slate-300">
            Score: <span className="text-white">{Score}</span>
          </p>
        )}
      </div>

      <div className="shrink-0">
        <img
          src={Link}
          alt="Certificate"
          className="h-[120px] w-[120px] rounded-2xl object-cover"
        />
      </div>
    </div>
  );
};

export default Qualification;