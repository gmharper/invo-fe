import type { StoredInventory } from "@/assets/testdata/userInventories";
import { useInventoriesStore, useItemsStore, useNodesStore, type StoredItem, type StoredNode } from "@/state"


export function computeInput(node:StoredNode, outputIdx:number) {
    switch (node.nodeType) {
        case 'inputWorkflow':
            return computeInputWorkflow(node, outputIdx)
        case 'inputInventory':
            return computeInputInventory(node, outputIdx)
        case 'inputItem':
            return computeInputItem(node, outputIdx)
        case 'inputString':
            return node.outputs[0].value
        case 'inputNumber':
            return node.outputs[0].value
        case 'inputVector':
            return node.outputs[0].value
        case 'inputSeed':
            return node.outputs[0].value
        case 'inputPrimitive':
            return computeInputPrimitive(node, outputIdx)
        case 'inputArray':
            return node.outputs[0].value
        case 'inputTable':
            return node.outputs[0].value
        case 'inputJson':
            return node.outputs[0].value
    };
};


function computeInputWorkflow(node:StoredNode, outputIdx:number) {

};

function computeInputInventory(node:StoredNode, outputIdx:number) {
    const inventoryId = node.inputs[0].value;
    if (!inventoryId) return null;

    const inventory:StoredInventory|undefined = useInventoriesStore(s => s.inventories.get(inventoryId));
    if (!inventory) return null;

    switch (outputIdx) {
        case 0:
            return
        default:
            return null
    };
};

function computeInputItem(node:StoredNode, outputIdx:number) {
    const itemId = node.inputs[0].value;
    if (!itemId) return null;

    const item:StoredItem|undefined = useItemsStore(s => s.items.get(itemId));
    if (!item) return null;

    switch (outputIdx) {
        case 0:
            return item.body
        case 1:
            return //item.table
        case 2:
            return //item.json
        default:
            return null
    };
};


function computeInputPrimitive(node:StoredNode, outputIdx:number) {

};