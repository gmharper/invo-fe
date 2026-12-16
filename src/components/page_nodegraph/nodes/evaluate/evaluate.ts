import { useNodesStore } from "@/state";
const { setNode } = useNodesStore.getState();

import type { StoredNode, StoredSocket } from "@/state";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

import { getCompute } from "./compute";

// First check the output node
// get which input we want to access
// If input has no connecting link then return null
// get the connecting link to the input
// get the node & field that this link connects to
// if the node is not dirty return the cached value
// if the node is dirty then run nodes compute function


// We start from the first connecting node to the output
// This is a recursive function
export function evaluateNode(nodeId:string, outputIdx:number):any|Promise<any>|null {
    const { nodes } = useNodesStore.getState();

    if (!nodeId || outputIdx===null || outputIdx===undefined) return null;
    if (!nodes || !nodes.has(nodeId)) return null;

    const node:StoredNode|undefined = { ...nodes.get(nodeId) };
    if (!node) return null;

    let result:any = 0

    // Node is not dirty, simply return the value, if it is then compute output value
    if (["input"].includes(node.operation)) {
        result = getCompute(node, outputIdx);
        node.outputs[outputIdx].value = result;
    }

    else if (node.dirty) {
        // Set the inputs of the node to the output values of connected node
        if (node.inputs && node.inputs.length > 0) {
            node.inputs.forEach((input:InputField, idx:number) => {
                if (!input || !input.inputNode || input.inputIdx===null || input.inputIdx===undefined) return;
                
                const value = evaluateNode(input.inputNode, input.inputIdx);
                node.inputs[idx].value = value;
            })
        };
        
        // The output result
        result = getCompute(node, outputIdx);
        console.log("Node is dirty, returning computed result.", node.name, result)
        node.outputs[outputIdx].value = result;
    }

    else { 
        result = node.outputs[outputIdx].value
        console.log("Node is not dirty, returning output.", node.name, result)
    };

    setNode(nodeId, { ...node, dirty:false });

    return result;
};