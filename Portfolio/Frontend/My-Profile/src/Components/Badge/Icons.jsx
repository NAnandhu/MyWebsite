import React from "react";

const Icons = ({ Image, Link, className = "" }) => {
  const content = (
    <div className={`overflow-hidden rounded-full ${className}`}>
      {Image && (
        <img src={Image} alt="" className="h-full w-full object-cover" />
      )}
    </div>
  );

  if (Link) {
    return (
      <a href={Link} target="_blank" rel="noopener noreferrer" aria-label="social link">
        {content}
      </a>
    );
  }

  return content;
};

export default Icons;