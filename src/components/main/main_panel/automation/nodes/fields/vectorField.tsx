import { memo } from "react";
import z from "zod";

import { colStyling } from "../style";
import NumberField from "./numberField";
import { useNodesStore } from "@/state";
import BlankField from "./blankField";
import Socket from "../socket";
import type { InputField, OutputField } from "@/classes/ClassNode";

const VectorSchema = z.tuple([
    z.number().nullable(), 
    z.number().nullable(), 
    z.number().nullable()
]);

const { setValue } = useNodesStore.getState();

const VectorField = memo(function VectorField({ nodeId, inputType, idx, field }:{ 
    nodeId:string,
    inputType:number,
    idx:number,
    field:InputField|OutputField|undefined,
}):React.JSX.Element {
    const valueParsed = VectorSchema.parse(field?.value ?? [0, 0, 0]);

    const onValueChange = (nodeId:string, inputType:number, idx:number, value:unknown, vectorIdx:number) => {

    };

    return (
        <div className='relative flex flex-row w-full h-full items-center'>
            <div className='flex flex-col w-full h-full'>
                <NumberField nodeId={nodeId} inputType={inputType} idx={idx} value={valueParsed[0]} onValueChange={onValueChange} />
                <NumberField nodeId={nodeId} inputType={inputType} idx={idx} value={valueParsed[1]} onValueChange={onValueChange} />
                <NumberField nodeId={nodeId} inputType={inputType} idx={idx} value={valueParsed[2]} onValueChange={onValueChange} />
            </div>
        </div>
    )
});

export default VectorField;