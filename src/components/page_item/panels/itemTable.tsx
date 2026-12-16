import { memo, useEffect, useState } from "react";

import { getTable } from "../../../scripts/api/get";
import { useTablesStore, type Table as TableClass } from "@/state";

import { Table, TableOptionsBar, TableEntries } from "../../style";
import { tableCellsToJson } from "@/scripts/utility/parse";
import { type StoredTable, formatTable } from "@/schema/table/tableSchema";


const ItemTable = memo(function ItemTable({ _id }:{ _id:string|null }) {
    const [table, setTable] = useState<StoredTable|null>(null);
    const tableJson = tableCellsToJson(table);
    console.log(tableJson);

    useEffect(() => {
        async function get() {
            const table = await getTable(_id)

            return table;
        };

        get()
            .then((table) => {
                const formattedTable = formatTable(table)
                console.log(formattedTable);
                setTable(formattedTable);
            })
    }, [_id]);

    return (
        <div className='flex flex-col space-y-2 py-1'>
            {
                table && (
                <>
                    <TableOptionsBar table={table} focusedCell={table.props?.focused_cell} />

                    {
                        table.props?.view==='table'? <Table table={table} />
                        : table.props?.view==='entries'? <TableEntries columns={table.columns} cells={table.cells} />
                        : table.props?.view==='json'? <></>
                        : <></>
                    }
                </>
            )}
        </div>
    )
});

export default ItemTable;