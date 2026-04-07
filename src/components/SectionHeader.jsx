import React from "react";

const SectionHeader = ({
  icon,
  title,
  subtitle,
  dark = false,
  color = "cyan",
}) => {
  void React;

  const colorStyles = {
    cyan: dark
      ? "bg-cyan-500/20 text-cyan-400"
      : "bg-cyan-100 text-cyan-600",
    green: dark
      ? "bg-green-500/20 text-green-400"
      : "bg-green-100 text-green-600",
  };

  return (
    <div className="mb-8 flex items-center gap-4">
      {icon && (
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
            colorStyles[color]
          }`}
        >
          {icon}
        </div>
      )}

      <div>
        <h2
          className={`text-3xl md:text-4xl font-bold font-serif ${
            dark ? "text-white" : "text-primary"
          }`}
        >
          {title}
        </h2>

        {subtitle && (
          <p className={`${dark ? "text-slate-300" : "text-muted"} text-sm`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default SectionHeader;