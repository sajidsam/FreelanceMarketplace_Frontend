import React from "react";

const LoadingSpinner = ({ label = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="w-9 h-9 rounded-full border-3 border-emerald-200 border-t-emerald-600 animate-spin" />
      <p className="text-xs font-semibold text-slate-500">{label}</p>
    </div>
  );
};

export default LoadingSpinner;
