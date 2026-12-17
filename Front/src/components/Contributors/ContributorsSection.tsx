import type React from "react";
import { useEffect, useState } from "react";
import { useContributorsStore } from "../../store/common/useContributorsStore";
import config from "../../config/config";
import { Github, Users, ExternalLink, X } from "lucide-react";

const ContributorsSection: React.FC = () => {
  const { contributors, isLoading, error, fetchContributors } =
    useContributorsStore();
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    fetchContributors();
  }, [fetchContributors]);

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 shrink-0"
        aria-label="مشاهده مشارکت‌کنندگان"
      >
        <Users className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 text-center max-w-sm w-full relative">
        <button
          onClick={() => setIsExpanded(false)}
          className="absolute top-3 right-3 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
          aria-label="بستن"
        >
          <X className="w-5 h-5" />
        </button>

        {isLoading ? (
          <div className="animate-pulse">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-32 mx-auto mb-4"></div>
            <div className="flex justify-center gap-3">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"
                ></div>
              ))}
            </div>
          </div>
        ) : error ? (
          <>
            <Github className="cursor-pointer w-8 h-8 text-gray-400 dark:text-gray-500 mx-auto mb-3" />
            <a
              href={config.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Github className="cursor-pointer w-4 h-4 ml-2" />
              مشاهده پروژه
              <ExternalLink className="w-4 h-4 mr-2" />
            </a>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center mb-4">
              <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400 ml-2" />
              <h3 className="text-base font-bold text-gray-900 dark:text-gray-100">
                مشارکت‌کنندگان
              </h3>
            </div>

            {contributors.length === 0 ? (
              <div className="text-center py-6">
                <Github className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  یافت نشد
                </p>
              </div>
            ) : (
              <div
                className="
                  flex justify-center gap-2 
                  overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pb-2
                  flex-wrap 
                "
              >
                {contributors.map((contributor) => (
                  <div
                    key={contributor.id}
                    className="flex flex-col items-center group flex-shrink-0 w-14"
                  >
                    <a
                      href={contributor.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transition-transform duration-200 group-hover:scale-110"
                    >
                      <img
                        src={contributor.avatar_url || "/placeholder.svg"}
                        alt={contributor.login}
                        className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 group-hover:border-indigo-400 transition-all duration-200 shadow-sm group-hover:shadow-md mx-auto"
                      />
                    </a>
                    <span
                      className="text-[10px] text-gray-600 dark:text-gray-400 mt-1 opacity-0 group-hover:opacity-100 
                                transition-opacity duration-200 text-center w-full overflow-hidden"
                    >
                      {contributor.login.length > 9
                        ? "..." + contributor.login.slice(0, 9)
                        : contributor.login}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <a
                href={config.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg text-sm font-medium hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4 ml-2" />
                مشاهده پروژه
                <ExternalLink className="w-4 h-4 mr-2" />
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ContributorsSection;
