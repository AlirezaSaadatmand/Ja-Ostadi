import type React from "react";
import { useEffect, useState } from "react";
import { useDepartmentsPageStore } from "../store/departments/useDepartmentsPageStore";
import DepartmentDetailModal from "../components/Department/DepartmentDetailModal";
import Header from "../components/Header";
import type { DepartmentDetail } from "../types";
import { Building2 } from "lucide-react";

const DepartmentsPage: React.FC = () => {
  const { departments, isLoading, error, fetchDepartmentsDetail } =
    useDepartmentsPageStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] =
    useState<DepartmentDetail | null>(null);

  useEffect(() => {
    fetchDepartmentsDetail();
  }, [fetchDepartmentsDetail]);

  const handleDepartmentClick = (department: DepartmentDetail) => {
    setSelectedDepartment(department);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDepartment(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir="rtl">
      <Header />

      <div className="bg-white dark:bg-gray-900 shadow-sm border-b lg:mt-20 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-10 relative">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              دپارتمان‌ها
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-3 text-xl">
              لیست دپارتمان‌ها با جزئیات
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 animate-pulse"
              >
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-12 text-red-600 dark:text-red-400">
            <p className="text-lg">خطا در بارگذاری دپارتمان‌ها: {error}</p>
          </div>
        )}

        {!isLoading && !error && departments.length === 0 && (
          <div className="text-center py-12">
            <svg
              className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4"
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
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              هیچ دپارتمانی یافت نشد.
            </p>
          </div>
        )}

        {!isLoading && !error && departments.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept) => (
              <div
                key={dept.id}
                onClick={() => handleDepartmentClick(dept)}
                className="group bg-white dark:bg-gray-900 rounded-xl shadow-md p-8 flex flex-col items-center text-center border border-gray-200 dark:border-gray-700 transition-all duration-300 cursor-pointer hover:shadow-xl hover:border-indigo-400 hover:bg-gradient-to-br from-white dark:from-gray-900 to-indigo-50 dark:to-indigo-500/10"
              >
                <div className="mb-6">
                  <Building2 className="w-14 h-14 text-green-600 dark:text-green-400 mx-auto" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  {dept.name}
                </h2>
                <div className="text-gray-700 dark:text-gray-300 text-lg space-y-2">
                  <p className="flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-indigo-500 dark:text-indigo-400 ml-2"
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
                    <span className="font-bold mr-1">
                      {dept.instructors_count}
                    </span>{" "}
                    استاد
                  </p>
                  <p className="flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-emerald-500 dark:text-emerald-400 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                    <span className="font-bold mr-1">{dept.courses_count}</span>{" "}
                    درس
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <DepartmentDetailModal
        isOpen={isModalOpen}
        onClose={closeModal}
        department={selectedDepartment}
      />
    </div>
  );
};

export default DepartmentsPage;
