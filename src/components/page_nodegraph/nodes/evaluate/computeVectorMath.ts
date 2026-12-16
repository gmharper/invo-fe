import type { StoredNode } from "@/state";
import type { InputField } from "@/schema/workflow/nodeSchema";

export function computeVectorMath(node:StoredNode, outputIdx:number) {
    if (!node || !node.inputs || node.inputs.length < 1) return [0, 0, 0];
    if (node.inputs.some((inputField:InputField) => (inputField.value===null || inputField.value===undefined || !Array.isArray(inputField.value)) )) return [0, 0, 0];

    const isValid = (length:number):boolean => {
        if (length===1) {
            if (node.inputs.length < 1) return false;
            if (!node.inputs[0] || !node.inputs[0].value) return false;
            if (node.inputs[0].value.length < 3) return false;
        } else if (length===2) {
            if (node.inputs.length < 2) return false;
            if (!node.inputs[0] || !node.inputs[0].value || !node.inputs[1] || !node.inputs[1].value) return false;
            if (node.inputs[0].value.length < 3 || node.inputs[1].value.length < 3) return false;
        };

        return true;
    };

    const getMagnitude = (vector:Array<number>) => {
        if (vector.length < 3) return 0;

        return Math.sqrt(Math.pow(vector[0], 2) + Math.pow(vector[1], 2) + Math.pow(vector[2], 2))
    };

    let magnitude:number = 0;

    switch (node.nodeType) {
        case "vectorAdd":
            if (!isValid(2)) return [0, 0, 0];

            return [
                node.inputs[0].value[0] + node.inputs[1].value[0],
                node.inputs[0].value[1] + node.inputs[1].value[1],
                node.inputs[0].value[2] + node.inputs[1].value[2]
            ];
        case "vectorSubtract":
            if (!isValid(2)) return [0, 0, 0];
            
            return [
                node.inputs[0].value[0] - node.inputs[1].value[0],
                node.inputs[0].value[1] - node.inputs[1].value[1],
                node.inputs[0].value[2] - node.inputs[1].value[2]
            ];
        case "vectorMultiply":
            if (!isValid(2)) return [0, 0, 0];
            
            return [
                node.inputs[0].value[0] * node.inputs[1].value[0],
                node.inputs[0].value[1] * node.inputs[1].value[1],
                node.inputs[0].value[2] * node.inputs[1].value[2]
            ];
        case "vectorDivide":
            if (!isValid(2)) return [0, 0, 0];
            
            return [
                node.inputs[0].value[0] / node.inputs[1].value[0],
                node.inputs[0].value[1] / node.inputs[1].value[1],
                node.inputs[0].value[2] / node.inputs[1].value[2]
            ];
        case "vectorCrossProduct":
            break;
        case "vectorDotProduct":
            if (!isValid(2)) return 0;

            return (node.inputs[0].value[0] * node.inputs[1].value[0]) + (node.inputs[0].value[1] * node.inputs[1].value[1]) + (node.inputs[0].value[2] * node.inputs[1].value[2]);
        case "vectorDistance":
            if (!isValid(2)) return 0;

            const sum1 = Math.pow((node.inputs[1].value[0] - node.inputs[0].value[0]), 2);
            const sum2 = Math.pow((node.inputs[1].value[1] - node.inputs[0].value[1]), 2);
            const sum3 = Math.pow((node.inputs[1].value[2] - node.inputs[0].value[2]), 2);

            return Math.sqrt(sum1 + sum2 + sum3)
        case "vectorLength":
            if (!isValid(1)) return 0;

            magnitude = getMagnitude(node.inputs[0].value);

            return magnitude;
        case "vectorNormalize":
            if (!isValid(1)) return [0, 0, 0];
            
            magnitude = getMagnitude(node.inputs[0].value);

            return [node.inputs[0].value[0]/magnitude, node.inputs[0].value[1]/magnitude, node.inputs[0].value[2].magnitude];
    }
};