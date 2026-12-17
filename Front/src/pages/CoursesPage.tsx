import type React from "react";
import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useCoursesPageStore } from "../store/courses/useCoursesPageStore";
import { useSemesterStore } from "../store/common/useSemesterStore";
import { useDepartmentsPageStore } from "../store/departments/useDepartmentsPageStore";
import { BookOpen, Clock } from "lucide-react";
import Header from "../components/Header";

const CoursesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    courses,
    isLoading,
    error,
    fetchCourses,
    selectedSemesterId,
    setSelectedSemesterId,
    selectedDepartmentId,
    setSelectedDepartmentId,
  } = useCoursesPageStore();

  const { semesters, fetchSemesters } = useSemesterStore();
  const { departments, fetchDepartmentsDetail } = useDepartmentsPageStore();

  useEffect(() => {
    fetchSemesters();
    fetchDepartmentsDetail();
  }, [fetchSemesters, fetchDepartmentsDetail]);

  useEffect(() => {
    const urlSemId = searchParams.get("semId");
    const urlDeptId = searchParams.get("deptId");

    if (urlSemId && !isNaN(Number(urlSemId))) {
      setSelectedSemesterId(Number(urlSemId));
    }
    if (urlDeptId && !isNaN(Number(urlDeptId))) {
      setSelectedDepartmentId(Number(urlDeptId));
    }
  }, [searchParams, setSelectedSemesterId, setSelectedDepartmentId]);

  useEffect(() => {
    if (semesters.length > 0 && selectedSemesterId === null) {
      setSelectedSemesterId(semesters[0].id);
    }
  }, [semesters, selectedSemesterId, setSelectedSemesterId]);

  useEffect(() => {
    if (departments.length > 0 && selectedDepartmentId === null) {
      setSelectedDepartmentId(departments[0].id);
    }
  }, [departments, selectedDepartmentId, setSelectedDepartmentId]);

  useEffect(() => {
    if (selectedSemesterId !== null && selectedDepartmentId !== null) {
      fetchCourses(selectedSemesterId, selectedDepartmentId);
    }
  }, [selectedSemesterId, selectedDepartmentId, fetchCourses]);

  useEffect(() => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    if (selectedSemesterId !== null) {
      newSearchParams.set("semId", selectedSemesterId.toString());
    } else {
      newSearchParams.delete("semId");
    }
    if (selectedDepartmentId !== null) {
      newSearchParams.set("deptId", selectedDepartmentId.toString());
    } else {
      newSearchParams.delete("deptId");
    }
    setSearchParams(newSearchParams, { replace: true });
  }, [selectedSemesterId, selectedDepartmentId, setSearchParams, searchParams]);

  const handleSemesterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSemId = e.target.value ? Number(e.target.value) : null;
    setSelectedSemesterId(newSemId);
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newDeptId = e.target.value ? Number(e.target.value) : null;
    setSelectedDepartmentId(newDeptId);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950" dir="rtl">
      <Header />

      <div className="block md:hidden bg-white dark:bg-gray-900 shadow-sm border-b mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex items-center justify-center">
          <div className="text-center flex-1">
            <h1 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
              دروس دانشگاه
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg sm:text-xl">
              لیست دروس بر اساس ترم و دپارتمان
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8 lg:mt-20 sm:mt-0">
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-2xl font-semibold text-gray-900 dark:text-gray-100 text-center mb-4 sm:mb-6">
            فیلتر دروس
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center items-center">
            <div className="w-full sm:w-1/2 lg:w-1/3">
              <label
                htmlFor="semester-filter"
                className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 sm:mb-2"
              >
                انتخاب ترم:
              </label>
              <select
                id="semester-filter"
                className="mt-1 block w-full pl-2 sm:pl-3 pr-8 sm:pr-10 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm"
                value={selectedSemesterId !== null ? selectedSemesterId : ""}
                onChange={handleSemesterChange}
                disabled={semesters.length === 0}
              >
                {semesters.length === 0 ? (
                  <option value="">در حال بارگذاری ترم‌ها...</option>
                ) : (
                  semesters.map((semester) => (
                    <option key={semester.id} value={semester.id}>
                      {semester.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="w-full sm:w-1/2 lg:w-1/3">
              <label
                htmlFor="department-filter"
                className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 sm:mb-2"
              >
                انتخاب دپارتمان:
              </label>
              <select
                id="department-filter"
                className="mt-1 block w-full pl-2 sm:pl-3 pr-8 sm:pr-10 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm"
                value={
                  selectedDepartmentId !== null ? selectedDepartmentId : ""
                }
                onChange={handleDepartmentChange}
                disabled={departments.length === 0}
              >
                {departments.length === 0 ? (
                  <option value="">در حال بارگذاری دپارتمان‌ها...</option>
                ) : (
                  departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>
        </div>

        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 animate-pulse"
              >
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="col-span-full text-center py-12 text-red-600 dark:text-red-400">
            <p className="text-lg">خطا در بارگذاری دروس: {error}</p>
          </div>
        )}

        {!isLoading && !error && courses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              هیچ درسی با فیلترهای انتخاب شده یافت نشد.
            </p>
          </div>
        )}

        {!isLoading && !error && courses.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {courses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="group bg-white dark:bg-gray-900 rounded-xl shadow-md p-3 sm:p-6 flex flex-col items-center text-center border border-gray-200 dark:border-gray-700 transition-all duration-300 cursor-pointer hover:shadow-xl hover:border-emerald-400 hover:bg-gradient-to-br from-white dark:from-gray-900 to-emerald-50 dark:to-emerald-500/10"
              >
                <div className="mb-2 sm:mb-4">
                  <BookOpen className="w-8 h-8 sm:w-14 sm:h-14 text-emerald-600 dark:text-emerald-400 mx-auto" />
                </div>
                <h2 className="text-sm sm:text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2 sm:mb-4 leading-tight">
                  {course.name}
                </h2>
                <div className="text-gray-700 dark:text-gray-300 text-xs sm:text-lg space-y-2 sm:space-y-4">
                  <p className="flex items-center justify-center">
                    {course.instructor_name ? (
                      <svg
                        className="w-3 h-3 sm:w-6 sm:h-6 text-[#059669] dark:text-emerald-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="7" r="4" />
                        <path d="M5.5 21h13a2 2 0 002-2v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1a2 2 0 002 2z" />
                      </svg>
                    ) : null}
                    <span className="font-bold mr-1">
                      {course.instructor_name
                        ? course.instructor_name
                        : "استاد مشخص نشده"}
                    </span>
                  </p>
                  {course.class_times && course.class_times.length > 0 && (
                    <div className="w-full flex flex-wrap justify-center gap-1 mb-2 sm:mb-3">
                      {course.class_times.map((ct, idx) => (
                        <div
                          key={idx}
                          className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 rounded-full px-2 py-0.5 text-[9px] sm:text-xs"
                        >
                          <Clock className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                          <span className="font-medium">{ct.day}</span>
                          <span className="tabular-nums">
                            {ct.start_time}-{ct.end_time}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
