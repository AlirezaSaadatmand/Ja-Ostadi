import type React from "react";
import type { CourseResponse } from "../../types";

interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: CourseResponse | null;
  onAddToSchedule: (course: CourseResponse) => void;
  onRemoveFromSchedule?: (courseId: number) => void;
  isScheduledCourse?: boolean;
}

const CourseModal: React.FC<CourseModalProps> = ({
  isOpen,
  onClose,
  course,
  onAddToSchedule,
  onRemoveFromSchedule,
  isScheduledCourse,
}) => {
  if (!isOpen || !course) return null;

  const handleAddToSchedule = () => {
    onAddToSchedule(course);
    onClose();
  };

  const handleRemoveFromSchedule = () => {
    if (onRemoveFromSchedule) {
      onRemoveFromSchedule(course.course.id);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-gray-900/20 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      dir="rtl"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-7 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              جزئیات درس
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-7">
          <div className="space-y-4">
            {/* Course Name */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {course.course.name}
              </h3>
              <div className="flex items-center space-x-4 space-x-reverse text-base text-gray-600 dark:text-gray-400">
                <span className="bg-blue-100 dark:bg-blue-500/20 text-blue-800 dark:text-blue-300 px-3 py-1.5 rounded">
                  کد: {course.course.number}
                </span>
                <span className="bg-green-100 dark:bg-green-500/20 text-green-800 dark:text-green-300 px-3 py-1.5 rounded">
                  گروه: {course.course.group}
                </span>
                <span className="bg-purple-100 dark:bg-purple-500/20 text-purple-800 dark:text-purple-300 px-3 py-1.5 rounded">
                  {course.course.units} واحد
                </span>
              </div>
            </div>

            {/* Department */}
            <div className="flex items-center">
              <svg
                className="w-6 h-6 text-gray-400 dark:text-gray-500 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
              <span className="text-gray-800 dark:text-gray-200">
                <strong>دپارتمان:</strong> {course.department.name}
              </span>
            </div>

            {/* Instructor */}
            <div className="flex items-center">
              <svg
                className="w-6 h-6 text-gray-400 dark:text-gray-500 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span className="text-gray-800 dark:text-gray-200">
                <strong>استاد:</strong> {course.instructor.name || ""}
              </span>
            </div>

            {/* Schedule Times */}
            <div>
              <div className="flex items-center mb-3">
                <svg
                  className="w-6 h-6 text-gray-400 dark:text-gray-500 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  زمان‌های کلاس:
                </span>
              </div>
              <div className="space-y-2">
                {course.time?.map((timeSlot, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <span className="font-semibold text-gray-900 dark:text-gray-100">
                          {timeSlot.day}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          {timeSlot.start_time} - {timeSlot.end_time}
                        </span>
                      </div>
                      <span className="text-base bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 px-3 py-1.5 rounded">
                        {timeSlot.room}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-7 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <div className="flex space-x-3 space-x-reverse">
            {isScheduledCourse ? (
              <button
                onClick={handleRemoveFromSchedule}
                className="flex-1 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
              >
                حذف از برنامه
              </button>
            ) : (
              <button
                onClick={handleAddToSchedule}
                className="flex-1 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
              >
                افزودن به برنامه
              </button>
            )}
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-5 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-semibold"
            >
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseModal;
