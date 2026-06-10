import type { StoredNode } from "@/state";
import type { InputField } from "@/classes/ClassNode";

export function computeConvertor(node:StoredNode, outputIdx:number) {
    if (node.inputs.length < 1) return null;
    if (node.inputs.some((inputField:InputField) => (inputField.value===null || inputField.value===undefined || (typeof(inputField.value) !== 'number')) )) return null;
    
    switch (node.nodeType) {
        case 'convertorClamp':
            return computeClamp(node, outputIdx)
        case 'convertorToRad':
            return node.inputs[0] * (Math.PI / 180)
        case 'convertorToDeg':
            return node.inputs[0] * (180 / Math.PI)
        case 'convertorRange':
            return computeRange(node, outputIdx)
        case 'convertorMapRange':
            return computeMapRange(node, outputIdx)
    };
};


function computeClamp(node:StoredNode, outputIdx:number) {
    return 0
};

function computeRange(node:StoredNode, outputIdx:number) {
    return 0
};

function computeMapRange(node:StoredNode, outputIdx:number) {
    return 0
};