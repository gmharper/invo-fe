import type { StoredNode } from "@/state";
import type { InputField } from "@/schema/workflow/nodeSchema";

export function computeMath(node:StoredNode, outputIdx:number):number|null|undefined {
    if (node.inputs.length < 1) return 0;
    if (node.inputs.some(
        (inputField:InputField) => (inputField.value===null || inputField.value===undefined || (typeof(inputField.value) !== 'number')) 
    )) return 0;

    switch (node.nodeType) {
        case 'mathAdd':
            if (node.inputs.length < 2) return 0;
            return (node.inputs[0].value + node.inputs[1].value);

        case 'mathSubtract':
            if (node.inputs.length < 2) return 0;
            return (node.inputs[0].value - node.inputs[1].value);

        case 'mathMultiply':
            if (node.inputs.length < 2) return 0;
            return (node.inputs[0].value * node.inputs[1].value);

        case 'mathDivide':
            if (node.inputs.length < 2) return 0;
            return (node.inputs[0].value / node.inputs[1].value);

        case 'mathAbs':
            return (Math.abs(node.inputs[0].value));

        case 'mathPow':
            if (node.inputs.length < 2) return 0;
            return (Math.pow(node.inputs[0].value, node.inputs[1].value));

        case 'mathSqrt':
            return (Math.sqrt(node.inputs[0].value));

        case 'mathInvSqrt':
            return (1 / Math.sqrt(node.inputs[0].value));

        case 'mathLog':
            return (Math.log(node.inputs[0].value));

        case 'mathExp':
            return (Math.exp(node.inputs[0].value));
    };
};

export function computeMathCompare(node:StoredNode, outputIdx:number):number|null|undefined {
    if (node.inputs.length < 1) return null;
    if (node.inputs.some((inputField:InputField) => (inputField.value===null || inputField.value===undefined || (typeof(inputField.value) !== 'number')) )) return null;

    switch (node.nodeType) {
        case 'mathFloor':
            return (Math.floor(node.inputs[0].value))
        case 'mathCeil':
            return (Math.ceil(node.inputs[0].value))
        case 'mathRound':
            return (Math.round(node.inputs[0].value))
        case 'mathStep':
            return computeMathStepped()
        case 'mathFract':
            return (node.inputs[0].value - Math.round(node.inputs[0].value))        
        case 'mathMod':
            if (node.inputs.length < 2) return null;
            return (node.inputs[0].value % node.inputs[1].value)
        case 'mathSign':
            return (Math.sign(node.inputs[0].value))  
    };
};

export function computeMathRound(node:StoredNode, outputIdx:number):number|null|undefined {
    if (node.inputs.length < 1) return null;
    if (node.inputs.some((inputField:InputField) => (inputField.value===null || inputField.value===undefined || (typeof(inputField.value) !== 'number')) )) return null;

    switch (node.nodeType) {
        case 'mathFloor':
            return (Math.floor(node.inputs[0].value))
        case 'mathCeil':
            return (Math.ceil(node.inputs[0].value))
        case 'mathRound':
            return (Math.round(node.inputs[0].value))
        case 'mathStep':
            return computeMathStepped()
        case 'mathFract':
            return (node.inputs[0].value - Math.round(node.inputs[0].value))        
        case 'mathMod':
            if (node.inputs.length < 2) return null;
            return (node.inputs[0].value % node.inputs[1].value)
        case 'mathSign':
            return (Math.sign(node.inputs[0].value))          
    };
};

export function computeMathTrig(node:StoredNode, outputIdx:number):number|null|undefined {
    if (node.inputs.length < 1) return null;
    if (node.inputs.some((inputField:InputField) => (inputField.value===null || inputField.value===undefined || (typeof(inputField.value) !== 'number')) )) return null;

    switch (node.nodeType) {
        case 'mathSin':
            return (Math.sin(node.inputs[0].value))
        case 'mathCos':
            return (Math.cos(node.inputs[0].value))
        case 'mathTan':
            return (Math.tan(node.inputs[0].value))
        case 'mathArcSin':
            return (Math.asin(node.inputs[0].value))
        case 'mathArcCos':
            return (Math.acos(node.inputs[0].value))
        case 'mathArcTan':
            return (Math.atan(node.inputs[0].value))
        case 'mathSinh':
            return (Math.sinh(node.inputs[0].value))
        case 'mathCosh':
            return (Math.cosh(node.inputs[0].value))
        case 'mathTanh':
            return (Math.tanh(node.inputs[0].value))
        default:
            return null
    };
};

function computeMathStepped() {
    return 0;
};