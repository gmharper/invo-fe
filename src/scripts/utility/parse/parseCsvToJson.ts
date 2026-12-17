function parseCsvToJson(csv:string) {
  const lines = csv.trim().split("\n");

  // Split a CSV line into fields, respecting quotes
  const parseLine = (line:string) => {
    const result = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"' && line[i + 1] === '"') {
        // Escaped quote
        current += '"';
        i++;
      } else if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        result.push(current);
        current = "";
      } else {
        current += char;
      }
    }

    result.push(current);
    return result;
  };

  const headers = parseLine(lines[0]);
  const rows = lines.slice(1);

  return rows.map((line) => {
    const values = parseLine(line);
    const obj:any = {};

    headers.forEach((h, i) => {
      obj[h] = values[i] ?? "";
    });

    return obj;
  });
};

export default parseCsvToJson;