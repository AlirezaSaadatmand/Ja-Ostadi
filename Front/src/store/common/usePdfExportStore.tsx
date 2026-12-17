import { create } from "zustand";
import html2pdf from "html2pdf.js";
import toast from "react-hot-toast";
import { createRoot } from "react-dom/client";
import PdfDocument from "../../components/PdfDocument";
import type { CourseResponse } from "../../types";
import type { TableCell } from "../schedule/useScheduleTableStore";

interface PdfExportData {
  scheduledCourses: CourseResponse[];
  table: Record<string, TableCell>;
  days: string[];
  timeSlots: { label: string; key: string; start: string; end: string }[];
  isRotated?: boolean;
}

interface PdfExportStore {
  isExporting: boolean;
  exportPdf: (data: PdfExportData) => Promise<void>;
}

export const usePdfExportStore = create<PdfExportStore>((set) => ({
  isExporting: false,

  exportPdf: async (data) => {
    set({ isExporting: true });
    toast.loading("در حال تولید PDF...", { id: "pdf-export-toast" });

    let tempDiv: HTMLDivElement | null = null;
    let root: ReturnType<typeof createRoot> | null = null;

    try {
      tempDiv = document.createElement("div");
      tempDiv.className = "pdf-export-root";
      tempDiv.style.width = "100%";
      tempDiv.style.overflow = "visible";
      tempDiv.style.direction = "rtl";
      tempDiv.style.backgroundColor = "#fff";

      // center content
      tempDiv.style.display = "flex";
      tempDiv.style.flexDirection = "column";
      tempDiv.style.alignItems = "center";
      tempDiv.style.justifyContent = "flex-start";
      tempDiv.style.padding = "20px";

      document.body.appendChild(tempDiv);

      root = createRoot(tempDiv);
      root.render(<PdfDocument {...data} />);

      await new Promise((resolve) => setTimeout(resolve, 100));

      const format: [number, number] =
        data.scheduledCourses.length > 8 ? [1920, 1700] : [1920, 1450];

      const opt = {
        filename: "برنامه_هفتگی.pdf",
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          foreignObjectRendering: true,
          backgroundColor: "#fff",
          scrollX: 0,
          scrollY: 0,
          allowTaint: true,
          logging: false,
        },
        jsPDF: {
          unit: "pt" as const,
          format,
          orientation: "landscape" as const,
        },
      };

      await html2pdf().set(opt).from(tempDiv).save();

      toast.success("برنامه هفتگی با موفقیت به PDF تبدیل شد.", {
        id: "pdf-export-toast",
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("خطا در تولید فایل PDF", { id: "pdf-export-toast" });
    } finally {
      if (root) {
        root.unmount();
      }
      if (tempDiv && tempDiv.parentNode) {
        tempDiv.parentNode.removeChild(tempDiv);
      }
      set({ isExporting: false });
    }
  },
}));
