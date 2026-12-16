import { memo } from "react";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";
import { fieldStyling } from "../style";

const TableField = memo(function TableField({ nodeId, inputType, idx, value }:{
    nodeId:string,
    inputType:number,
    idx:number,
    value:any,
}):React.JSX.Element {
    return (
        <>
            <div className={fieldStyling}>
                <p className='flex text text-xs items-center px-2'>{ value?.name ?? "Table" }</p>
            </div>
        </>
    )
});

export default TableField;