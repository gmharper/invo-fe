import z from "zod";
import { ObjectIdSchema } from "../z";

export const TablePropsSchema = z.object({
    view: z.string().default("table"),
    format: z.string().default("formatted"),
    sort: z.number().nullable(),
    sort_direction: z.string().nullable(),
    focused_cell: z.string().nullable(),
    selected: z.set(z.string())
});
export type TableProps = z.infer<typeof TablePropsSchema>;
export const defaultTableProps = {
    view: "table",
    format: "formatted",
    sort: null,
    sort_direction: null,
    focused_cell: null,
    selected: new Set([])
};

export const CellSchema = z.object({
    cell_color: z.string().optional(),
    font: z.string().optional(),
    font_color: z.string().optional(),
    bold: z.boolean().optional(),
    italic: z.boolean().optional(),
    underline: z.boolean().optional(),
    linethrough: z.boolean().optional(),
    text_size: z.number().optional(),
    horizontal_align: z.string().default("left").optional(),
    value: z.any().nullable().optional(),
    comment: z.string().nullable().optional()
});
export type Cell = z.infer<typeof CellSchema>;
export const defaultCell = {
    cell_color: 'transparent',
    font: 'arial',
    font_color: '',
    bold: false,
    italic: false,
    underline: false,
    linethrough: false,
    text_size: 11,
    horizontal_align: "left",
    value: null,
    comment: null
};
export const defaultCells = []

const RowSchema = z.object({
    height: z.number().optional()
});
export type Row = z.infer<typeof RowSchema>;
export const defaultRow:Row = {
    height: 24
};

export const ColumnSchema = z.object({
    id: z.string().nullable(),
    width: z.number().optional()
});
export type Column = z.infer<typeof ColumnSchema>;
export const defaultColumns:Array<Column> = []


export const StoredTableSchema = z.object({
    _id: ObjectIdSchema.optional(),
    props: TablePropsSchema.optional(),
    rows: z.array(RowSchema).optional(),
    columns: z.array(ColumnSchema).optional(),
    cells: z.array(z.array(CellSchema)).optional(),
    entries: z.array(z.array(z.any())).optional()
});
export type StoredTable = z.infer<typeof StoredTableSchema>;


const defaultTable:StoredTable = {
    _id: "",
    props: { ...defaultTableProps },
    rows: [],
    columns: [],
    cells: [],
    entries: []
};

export function formatTable(table:any):StoredTable {
    const formattedTable = { ...defaultTable };
    formattedTable["props"] = { ...defaultTableProps };

    if (table.hasOwnProperty("entries") && !table.hasOwnProperty("cells")) {
        const newCells = table.entries.map((row:Array<any>) => {
            return row.map(() => { return { ...defaultCell } })
        });

        formattedTable['cells'] = newCells;
    };

    if (!table.hasOwnProperty("rows")) {
        const newRows = table.entries.map((_row:Array<any>) => {
            return { ...defaultRow }
        })

        formattedTable['rows'] = newRows
    };

    for (const key in table) {
        if (key in defaultTable) {
            const typedKey = key as keyof StoredTable;

            switch (typedKey) {
                case "props":
                    if (!formattedTable.hasOwnProperty("props") || !formattedTable.props) break;

                    for (const propKey in table.props) {
                        const typedPropKey = propKey as keyof TableProps;

                        // @ts-ignore
                        formattedTable["props"][typedPropKey] = table.props[typedPropKey]
                    }
                    break;
                default:
                    formattedTable[typedKey] = structuredClone(table[typedKey])
            }
        }
    }

    return formattedTable;
};