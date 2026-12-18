// Save a list of rows as a .csv file that opens in Excel
export function downloadCsv(fileName, rows) {
  // Put quotes around every value so commas inside text do not break columns
  const text = rows
    .map((row) => row.map((v) => '"' + String(v ?? "").replaceAll('"', '""') + '"').join(","))
    .join("\n");

  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(link.href);
}
