import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { z } from 'zod';

import { StoredTableSchema, type StoredTable, type Column, type Cell, defaultColumns, defaultCell } from '@/schema/table/tableSchema';
export { StoredTableSchema, type StoredTable };

type TablesState = {
    initialLoad: boolean,
    hydrated: boolean,

    tables: Map<string, StoredTable>,
    tableIds: Set<string>,

    addTable: (id:string, table:any) => void,
    deleteTable: (id:string) => void,

    getColumn: (id:string, colIdx:number) => Column|null,
    getCell: (id:string, rowIdx:number, colIdx:number) => Cell|null,

    setProp: (id:string, value:any) => void,
    setRow: (id:string, idx:number, row:any) => void,
    setColumn: (id:string, idx:number, column:any) => void,
    setCell: (id:string, rowIdx:number, colIdx:number, cell:any) => void,
    setEntry: (id:string, rowIdx:number, colIdx:number, value:any) => void,

    sortColumn: (id:string, colIdx:number, direction:string) => void,

    addRow: (id:string, idx:number) => void,
    addColumn: (id:string, idx:number) => void,

    moveRow: (id:string, from:number, to:number) => void,
    moveColumn: (id:string, from:number, to:number) => void,
    moveCell: (id:string, from:[number, number], to:[number, number], type:'replace'|'swap') => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    initialLoad: false,
    
    tables: new Map<string, StoredTable>(),
    tableIds: new Set<string>()
};

export const useTablesStore = create<TablesState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,

            addTable: (id, table) => 
                set(s => {
                    if (!id || !table) return s;

                    const next = s.tables;
                    const ids = s.tableIds;

                    next.set(id, table);
                    ids.add(id);

                    return { tables:next, tableIds:ids };
                }),

            deleteTable: (id) =>
                set(s => {
                    if (!id) return s;

                    const next = s.tables;
                    const ids = s.tableIds;

                    next.delete(id);
                    ids.delete(id);

                    return { tables:next, tableIds:ids };
                }),

            getColumn: (id, colIdx) => {
                if (!id || isNaN(colIdx) || colIdx < 0) return null;
                if (!get().tables.has(id)) return null;

                const table = get().tables.get(id);
                if (!table || !table.columns || colIdx >= table.columns.length) return null;

                const column:Column = table.columns[colIdx];

                return column;
            },

            getCell: (id, rowIdx, colIdx) => {
                if (!id || isNaN(rowIdx) || isNaN(colIdx) || rowIdx < 0 || colIdx < 0) return null;
                if (!get().tables.has(id)) return null;

                const table = get().tables.get(id);
                if (!table || !table.cells || rowIdx >= table.cells.length) return null;

                const row = table.cells[rowIdx]
                if (!row || colIdx >= row.length) return null;

                const cell:Cell = { ...row[colIdx] };

                return cell;
            },

            setProp: (id, value) =>
                set(s => {
                    if (!id || !value || !s.tables.has(id)) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.props) return s;

                    table.props = { ...table.props, ...value };
                    next.set(id, table);

                    return { tables:next };
                }),

            setRow: (id, idx, row) => 
                set(s => {
                    if (!id || isNaN(idx) || !row || !s.tables.has(id)) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.rows) return s;
                    if (idx < 0 || idx >= table.rows.length) return s;

                    const Row = table.rows[idx];
                    if (!Row) return s;
                    table.rows[idx] = { ...Row, ...row };

                    return { tables:next };
                }),

            setColumn: (id, idx, column) =>
                set(s => {
                    if (!id || isNaN(idx) || !column || !s.tables.has(id)) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.columns) return s;
                    if (idx < 0 || idx >= table.columns.length) return s;

                    const Column = table.columns[idx];
                    if (!Column) return s;
                    table.columns[idx] = { ...Column, ...column };

                    return { tables:next };
                }),

            setCell: (id, rowIdx, colIdx, cell) =>
                set(s => {
                    if (!id || !cell || !s.tables.has(id)) return s;
                    if (isNaN(rowIdx) || isNaN(colIdx) || rowIdx < 0 || colIdx < 0) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.cells) return s;

                    if (rowIdx > table.cells.length) return s;
                    const Cell = table.cells[rowIdx][colIdx];
                    if (!Cell) return s;

                    console.log(table.cells[rowIdx][colIdx], cell)
                    table.cells[rowIdx][colIdx] = { ...Cell, ...cell };

                    next.set(id, table);

                    return { tables:next };
                }),

            setEntry: (id, rowIdx, colIdx, value) =>
                set(s => {
                    if (!id || !s.tables.has(id) || isNaN(rowIdx) || isNaN(colIdx) || rowIdx < 0 || colIdx < 0 || !value) return s;
                    
                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.entries) return s;

                    const row = table.entries[rowIdx];
                    if (!row || colIdx >= row.length) return s;

                    table.entries[rowIdx][colIdx] = value;

                    return { tables:next };
                }),

            sortColumn: (id, colIdx, direction) =>
                set(s => {
                    if (!id || !s.tables.has(id) || isNaN(colIdx) || !direction) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.cells || !table.entries) return s;

                    const cells = table.cells.sort((cells:Array<Cell>) => {

                    });
                    const entries = table.entries

                    return { tables:next };
                }),

            addRow: (id, idx) =>
                set (s => {
                    if (!id || !s.tables.has(id) || !isNaN(idx)) return s;

                    const next = new Map(s.tables);
                    const Table = structuredClone(next.get(id));
                    if (!Table || !Table.rows || !Table.columns || !Table.cells) return s;

                    Table.rows = structuredClone(Table.rows);
                    Table.cells = structuredClone(Table.cells)
                    const newRow = { height:25 };

                    const newCells:Array<Cell> = Array.from({ length: Table.columns.length }, () => ({ ...defaultCell }));

                    Table.rows.splice(idx, 0, newRow);
                    Table.cells.splice(idx, 0, [...newCells]);

                    next.set(id, Table);

                    return { tables:next };
                }),

            addColumn: (id, idx) =>
                set (s => {
                    if (!id || !s.tables.has(id) || isNaN(idx)) return s;

                    const next = new Map(s.tables);
                    const Table = structuredClone(next.get(id));
                    if (!Table || !Table.columns || !Table.cells) return s;

                    Table.columns = structuredClone(Table.columns);
                    Table.cells = structuredClone(Table.cells);
                    const newColumn = { id:"", width:100 };
                    const newCell = { ...defaultCell };

                    Table.columns.splice(idx, 0, newColumn);
                    Table.cells.forEach((row:Array<Cell>) => 
                        row.splice(idx, 0, newCell)
                    );

                    next.set(id, Table);

                    return { tables:next };
                }),

            moveRow: (id, from, to) => 
                set (s => {
                    if (!id || !s.tables.has(id) || isNaN(from) || isNaN(to) || from < 0 || to < 0) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.rows || !table.cells || from >= table.rows.length) return s;

                    const Row = { ...table.rows[from] };
                    const CellRow = { ...table.cells[from] };
                    if (!Row || !CellRow) return s;

                    // DELETE ORIGINAL
                    table.rows.splice(from, 1);
                    table.cells.splice(from, 1);

                    // MOVE TO NEW POSITION
                    table.rows.splice(to, 0, Row);
                    table.cells.splice(to, 0, CellRow);

                    next.set(id, table);

                    return { tables:next };
                }),

            moveColumn: (id, from, to) => 
                set (s => {
                    if (!id || !s.tables.has(id) || isNaN(from) || isNaN(to) || from < 0 || to < 0) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.columns || from >= table.columns.length) return s;

                    const Column = { ...table.columns[from] };
                    if (!Column) return s;

                    next.set(id, table);

                    return { tables:next };
            }),

            moveCell: (id, from, to, type) => 
                set (s => {
                    if (!id || !s.tables.has(id) || !Array.isArray(from) || !Array.isArray(to) || from.length < 2 || to.length < 2) return s;
                    if (isNaN(from[0]) || isNaN(from[1]) || isNaN(to[0]) || isNaN(to[1])) return s;

                    const next = new Map(s.tables);
                    const table = { ...next.get(id) };
                    if (!table || !table.cells || from[0] >= table.cells.length || to[0] >= table.cells.length) return s;

                    const CellFrom = { ...table.cells[from[0]][from[1]] };
                    const CellTo = { ...table.cells[to[0]][to[1]] };
                    if (!CellFrom || !CellTo) return s;

                    table.cells[from[0]][from[1]] = CellTo;
                    table.cells[to[0]][to[1]] = CellFrom;

                    next.set(id, table);

                    return { tables:next };
            }),

            hydrateFromData: (data) => set({
                tables: new Map(data.tables),
                tableIds: new Set(data.tableIds),

                hydrated: true
            }),

            reset: () => {
                set(initialState);
            }
        }), 
    )
);