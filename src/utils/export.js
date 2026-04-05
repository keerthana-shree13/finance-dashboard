export const exportCSV = (data) => {
  if (!data || data.length === 0) {
    alert("No data to export");
    return;
  }

  const headers = Object.keys(data[0]).join(",");
  const rows = data.map((row) => Object.values(row).join(","));

  const csvContent = [headers, ...rows].join("\n");
  downloadFile(csvContent, "transactions.csv", "text/csv");
};

export const exportJSON = (data) => {
  if (!data || data.length === 0) {
    alert("No data to export");
    return;
  }

  const jsonContent = JSON.stringify(data, null, 2);
  downloadFile(jsonContent, "transactions.json", "application/json");
};

const downloadFile = (content, filename, contentType) => {
  const blob = new Blob([content], { type: contentType });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};