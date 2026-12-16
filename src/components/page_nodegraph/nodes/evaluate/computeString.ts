import type { StoredNode } from "@/state";
import type { InputField } from "@/schema/workflow/nodeSchema";

import { capitalize } from "@mui/material";

export function computeString(node:StoredNode, outputIdx:number) {
    if (!node || !node.inputs || node.inputs.length < 1 || !node.inputs[0]) return "";

    const value:string = node.inputs[0].value
    if (typeof(value) !== "string") return "";

    switch (node.nodeType) {
        case "stringCapitalize":
            return capitalize(value);
        case "stringToLower":
            return value.toLowerCase();
        case "stringToUpper":
            return value.toUpperCase();
        case "stringSubstr":
            break;
        case "stringReplace":
            break;
        case "stringIncludes":
            break;
        case "stringIndexOf":
            break;
        case "stringLastIndexOf":
            break;
    }
};