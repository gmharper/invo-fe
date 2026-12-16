function detectDelimiter(text:string):string|null {
  // Count commas and tabs
  const commaCount = (text.match(/,/g) || []).length;
  const tabCount = (text.match(/\t/g) || []).length;

  if (tabCount === 0 && commaCount === 0) {
    return null; // no delimiter found
  }

  // If tabs dominate → TSV
  if (tabCount > commaCount) {
    return "\t";
  }

  // If commas dominate → CSV
  if (commaCount > tabCount) {
    return ",";
  }

  // If equal, fallback: Google Sheets uses tabs
  return "\t";
};

export default detectDelimiter;
