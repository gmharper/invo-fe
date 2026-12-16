import { memo } from "react";
import z from "zod";

import { colStyling } from "../style";
import NumberField from "./numberField";
import { useNodesStore } from "@/state";
import BlankField from "./blankField";
import Socket from "../socket";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

const VectorSchema = z.tuple([
    z.number().nullable(), 
    z.number().nullable(), 
    z.number().nullable()
]);

const { setValue } = useNodesStore.getState();

const VectorField = memo(function VectorField({ nodeId, inputType, idx, value }:{ 
    nodeId:string,
    inputType:number,
    idx:number,
    value:Array<number>,
}):React.JSX.Element {
    const valueParsed = VectorSchema.parse(value ?? [0, 0, 0]);

    const onValueChange = (nodeId:string, inputType:number, idx:number, value:number, vectorIdx?:number|undefined) => {
        if (vectorIdx === null || vectorIdx === undefined) return;

        const newVector = [...valueParsed]
        newVector[vectorIdx] = value

        setValue(nodeId, inputType, idx, newVector);
    };

    return (
        <div className='relative flex flex-row w-full h-full items-center'>
            <div className='flex flex-col w-full h-full'>
                <NumberField nodeId={nodeId} inputType={inputType} idx={idx} value={valueParsed[0] ?? 0} vectorIdx={0} onValueChange={onValueChange} />
                <NumberField nodeId={nodeId} inputType={inputType} idx={idx} value={valueParsed[1] ?? 0} vectorIdx={1} onValueChange={onValueChange} />
                <NumberField nodeId={nodeId} inputType={inputType} idx={idx} value={valueParsed[2] ?? 0} vectorIdx={2} onValueChange={onValueChange} />
            </div>
        </div>
    )
});

export default VectorField;