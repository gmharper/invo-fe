import { useNodesStore } from "@/state";
const { setNode } = useNodesStore.getState();

import type { StoredNode, StoredSocket } from "@/state";
import type { InputField, OutputField } from "@/classes/ClassNode";

import { getCompute } from "./compute";

// First check the output node
// get which input we want to access
// If input has no connecting link then return null
// get the connecting link to the input
// get the node & field that this link connects to
// if the node is not dirty return the cached value
// if the node is dirty then run nodes compute function


// We start from the first connecting node to the output
export function evaluateNode(nodeId:string, outputIdx:number):any|null {
    const { nodes } = useNodesStore.getState();

    if (!nodeId || outputIdx===null || outputIdx===undefined) return null;
    if (!nodes || !nodes.has(nodeId)) return null;

    const node:StoredNode|undefined = nodes.get(nodeId);
    if (!node) return null;

    // Node is not dirty, simply return the value, if it is then compute output value
    if (!node.dirty && !(node.outputs[outputIdx].value===null)) return node.outputs[outputIdx].value;

    let inputValues:Array<unknown> = []
    if (node.inputs && node.inputs.length > 0) inputValues = node.inputs.map((inputField:InputField) => { 
        if (!inputField || !inputField.hasOwnProperty('inputNode') || !inputField.hasOwnProperty('inputIdx')) return null;
        if (!inputField.inputNode) return inputField.value;
        if (inputField.inputIdx===null || inputField.inputIdx===undefined) return null;

        return evaluateNode(inputField.inputNode, inputField.inputIdx);
    });

    if (!inputValues || inputValues.length===0) return null;

    const result = getCompute(node, outputIdx);
    node.outputs[outputIdx].value = result;

    setNode(nodeId, { ...node, dirty:false });

    return result;
};