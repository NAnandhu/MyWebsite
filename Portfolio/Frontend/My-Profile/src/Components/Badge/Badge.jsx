import React from "react";

const Badge = ({ Icon, Value, className = "" }) => {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-4 py-2 ${className}`}
    >
      <p className="text-sm font-medium text-white">{Value}</p>
      {Icon && <img src={Icon} alt="icon" className="h-5 w-5" />}
    </div>
  );
};

export default Badge;