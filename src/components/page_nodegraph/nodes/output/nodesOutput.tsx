import type { StoredNode } from "@/state";

import JsonEntries from "@/components/style/json/jsonEntries";
import { formatTable } from "@/schema/table/tableSchema";

// COMPONENTS
import { Field } from "../fields";

import { colStyling, rowStyling } from "../style";
import type React from "react";
import { Table } from "@/components/style/table";

function NodeOutput({ nodeId, node }:{
    nodeId:string,
    node:StoredNode
}) {
    if (!node) return <></>

    const GetField = ({ type }:{ type:any }):React.JSX.Element => {
        switch (type) {
            case "number":
                return (
                    <div className='relative panel2 flex w-full h-6 bg-black rounded-sm px-2 items-center'>
                        <p className='text text-xs truncate justify-left'>{ String(node.inputs[0].value) }</p>
                    </div>
                )
            case "string":
                return (
                    <textarea className='ignore text text-xs min-w-full w-full min-h-16 p-1 rounded-md'
                        value={node.inputs[0].value}
                        readOnly={true}
                    />
                )
            case "object":
                if (node.inputs[0].value.hasOwnProperty("entries")) { 
                    const table = formatTable(node.inputs[0].value);
                    return (
                        <Table table={table} readOnly />
                    )
                }
                else return (
                    <JsonEntries 
                        styling='flex min-w-100 w-100'
                        input={node.inputs[0].value}
                        readOnly={true}
                    />
                )
        };

        return <></>
    };

    return (
        <div className={'flex flex-col'}>
            <Field nodeId={nodeId} idx={0} inputType={0} field={node.inputs[0]} useSocket={true}/>

            {
                node.inputs && (node.inputs.length) > 0 && node.inputs[0] && node.inputs[0].value && (
                <div className={rowStyling}>
                    <GetField type={typeof(node.inputs[0].value)} />
                </div>
            )}
        </div>
    )
};

export default NodeOutput