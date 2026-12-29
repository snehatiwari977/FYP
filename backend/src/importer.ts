
import ExcelJS from "exceljs";
import { writeFileSync } from "fs";

async function importExcel() {
  const book = new ExcelJS.Workbook();

  await book.xlsx.readFile("disaster_data_100.xlsx");

  const points: object[] = [];

  const sheet = book.worksheets[0];

  if (!sheet) {
    throw new Error("No worksheet found in Excel file");
  }

  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // Skip headings

    const title = row.getCell(1).text;
    const lat = Number(row.getCell(2).text);
    const lon = Number(row.getCell(3).text);

    if (
      !title ||
      !(lat >= 26.3 && lat <= 30.5 &&
        lon >= 80 && lon <= 88.3)
    ) {
      console.log("Rejected row", rowNumber);
      return;
    }

    points.push({
      title,
      lat,
      lon,
      date: row.getCell(4).text,
      details: row.getCell(5).text
    });
  });

  writeFileSync(
    "points.json",
    JSON.stringify(points, null, 2)
  );

  console.log("Imported", points.length, "points");
}

importExcel().catch((e) => console.log("Failed:", e.message));
