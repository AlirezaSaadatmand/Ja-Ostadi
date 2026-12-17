import React from "react";
import type { RoomScheduleCourse } from "../../types";
import { DAYS, TIME_SLOTS } from "../../store/usefull/useRoomScheduleStore";
import MobileTableViewport from "../common/MobileTableViewport";

interface Props {
  roomSchedule: RoomScheduleCourse[];
}

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const RoomWeeklyTableView: React.FC<Props> = ({ roomSchedule }) => {
  return (
    <div className="p-2 sm:p-4 lg:p-8 w-full" dir="rtl">
      <MobileTableViewport
        label="برنامه هفتگی کلاس"
        minWidth={1120}
        className="text-center"
      >
        <table className="w-full table-fixed border-collapse bg-white dark:bg-gray-900 rounded-lg shadow-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800">
              <th className="p-2 text-right font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 text-xs sm:text-sm">
                روز / ساعت
              </th>
              {TIME_SLOTS.map((slot) => (
                <th
                  key={slot.key}
                  className="p-1 sm:p-2 text-center font-semibold text-gray-700 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700 text-[10px] sm:text-sm"
                >
                  {slot.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {DAYS.map((day) => (
              <tr
                key={day}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="h-18 sm:h-22 p-1 sm:p-2 font-medium text-gray-600 dark:text-gray-400 bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-[10px] sm:text-sm">
                  {day}
                </td>

                {TIME_SLOTS.map((slot) => {
                  const course = roomSchedule.find((c) =>
                    c.time.some((t) => {
                      if (t.day !== day) return false;
                      const courseStart = toMinutes(t.start_time);
                      const courseEnd = toMinutes(t.end_time);
                      const slotStart = toMinutes(slot.start);
                      const slotEnd = toMinutes(slot.end);
                      return courseStart < slotEnd && courseEnd > slotStart;
                    }),
                  );

                  return (
                    <td
                      key={`${day}-${slot.key}`}
                      className="h-20 sm:h-24 border-b border-gray-200 dark:border-gray-700 border-l relative"
                    >
                      {course && (
                        <div
                          data-table-cell-content
                          className="absolute inset-0.5 bg-indigo-100 dark:bg-indigo-500/20 border border-indigo-300 dark:border-indigo-500/40 rounded-md p-0.5 sm:p-1 flex flex-col justify-center"
                        >
                          <div
                            data-table-text
                            className="text-[9px] sm:text-xs font-semibold text-indigo-900 dark:text-indigo-200 truncate text-center"
                          >
                            {course.courseName}
                          </div>
                          <div
                            data-table-text
                            className="text-[8px] sm:text-xs text-indigo-700 dark:text-indigo-300 truncate text-center lg:pt-1"
                          >
                            {course.instructor}
                          </div>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </MobileTableViewport>
    </div>
  );
};

export default RoomWeeklyTableView;
