import type { Cell, Column, StoredTable } from "@/schema/table/tableSchema";

function tableCellsToJson(table:StoredTable) {
    if (!table || !table.columns || !table.cells) return null;

    const keys = table.columns.map((column:Column) => column.id);

    const rows:Array<Record<string, any>> = table.cells.map((row:Array<Cell>) => {
        const newEntry:Record<string, any> = Object.create(null);

        keys.forEach((key:string|null, idx:number) => {
            if (!row[idx] || !row[idx].value) return;
            if (idx >= row.length) return;
            if (key===null) return;

            newEntry[key] = row[idx].value;
        });
        
        return newEntry;
    })

    return rows;
};

export default tableCellsToJson;