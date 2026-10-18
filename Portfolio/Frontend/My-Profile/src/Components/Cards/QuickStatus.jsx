import React from "react";
import CountUp from "react-countup";

const QuickStatusCard = ({
  value,
  showValue = true,
  valueSuffix = "",
  suffix = "",
  className = "",
  valueClassName = "",
  suffixClassName = "",
}) => {
  const hasValue =
    value !== undefined &&
    value !== null &&
    value !== "" &&
    Number.isFinite(Number(value));

  return (
    <div className={`p-4 ${className}`}>
      <div className="flex h-full flex-col items-center justify-center gap-1 text-center">
        {showValue && hasValue && (
          <span className={valueClassName}>
            <CountUp
              end={Number(value)}
              duration={3}
              enableScrollSpy
              scrollSpyOnce
            />
            {valueSuffix}
          </span>
        )}

        {suffix && (
          <span className={suffixClassName}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
};

export default QuickStatusCard;