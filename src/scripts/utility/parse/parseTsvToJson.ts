function parseTsvToJson(tsv:string) {
    const lines = tsv.trim().split("\n");

    const parseLine = (line) => line.split("\t");

    const headers = parseLine(lines[0]);
    const rows = lines.slice(1);

    return rows.map((line) => {
    const values = parseLine(line);
    const obj = {};

    headers.forEach((h, i) => {
        obj[h] = values[i] ?? "";
    });

    return obj;
    });
};

export default parseTsvToJson;