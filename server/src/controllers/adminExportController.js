import { getExcelExportBuffer, syncExcelExport } from "../utils/excelExport.js";

export async function downloadExcelExport(request, response) {
  try {
    const buffer = await getExcelExportBuffer();
    await syncExcelExport();

    response.setHeader("Content-Type", "application/vnd.ms-excel");
    response.setHeader("Content-Disposition", 'attachment; filename="skyhigh-data.xls"');
    response.send(buffer);
  } catch (error) {
    response.status(500).json({ message: "Could not generate Excel export." });
  }
}
