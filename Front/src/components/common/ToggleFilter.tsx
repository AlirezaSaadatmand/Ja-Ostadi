import type React from "react";

interface ToggleFilterProps {
  value: "department" | "semester";
  onValueChange: (value: "department" | "semester") => void;
}

const ToggleFilter: React.FC<ToggleFilterProps> = ({
  value,
  onValueChange,
}) => {
  const isDepartmentActive = value === "department";
  const isSemesterActive = value === "semester";

  return (
    <div
      className="flex rounded-lg bg-gray-100 dark:bg-gray-800 p-0.5 sm:p-1 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 shadow-inner"
      dir="rtl"
    >
      <button
        className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-4 rounded-md transition-colors duration-200 ${
          isDepartmentActive
            ? "bg-white dark:bg-gray-900 shadow text-indigo-700 dark:text-indigo-300"
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        }`}
        onClick={() => onValueChange("department")}
      >
        اساتید این رشته
      </button>
      <button
        className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-4 rounded-md transition-colors duration-200 ${
          isSemesterActive
            ? "bg-white dark:bg-gray-900 shadow text-indigo-700 dark:text-indigo-300"
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        }`}
        onClick={() => onValueChange("semester")}
      >
        اساتید این ترم
      </button>
    </div>
  );
};

export default ToggleFilter;
