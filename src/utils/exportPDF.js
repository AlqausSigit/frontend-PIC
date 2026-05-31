export function exportToPDF(elementId, title = 'Laporan ATLAS') {
  const element = document.getElementById(elementId);
  if (element) {
    window.print();
  } else {
    alert('Exporting PDF: ' + title);
    // Standard mock print trigger
    window.print();
  }
}
export default exportToPDF;
