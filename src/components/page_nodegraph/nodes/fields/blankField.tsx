import { memo } from "react";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

import { capitalize } from "@mui/material";

import { rowStyling, seperatorStyling } from "../style";

const BlankField = memo(function BlankField({ nodeId, inputType, field }:{
    nodeId:string,
    inputType:number,
    field:InputField|OutputField|null
}):React.JSX.Element {
    return (
        <>
        { inputType===0 ?
            <div className={rowStyling}>
                <div className={seperatorStyling} />
                <p className='white text-sm'>{ (field && field.hasOwnProperty('name')) ? field?.name : '' }</p>
                <div className='flex-1' />
            </div>
        : inputType===1 ?
            <div className={rowStyling}>
                <div className='flex-1' />
                <p className='white text-sm'>{ (field && field.hasOwnProperty('name')) ? field?.name : '' }</p>
                <div className={seperatorStyling} />
            </div>
            : <></>
        }
        </>
    )
});

export default BlankField;