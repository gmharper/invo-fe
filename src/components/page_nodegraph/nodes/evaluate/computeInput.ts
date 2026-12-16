import { 
    useInventoriesStore, 
    useItemsStore, 
    useItemsJsonStore,
    useTablesStore,
    useNodesStore, type StoredInventory, type StoredItem, type StoredNode } from "@/state";


import { getItemData, getTable } from "@/scripts/api/get/";
import { getUrl } from "@/scripts/utility/";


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
        case 'inputUrl':
            return computeInputUrl(node)
    };
};


function computeInputWorkflow(node:StoredNode, outputIdx:number) {

};

function computeInputInventory(node:StoredNode, outputIdx:number) {
    const inventoryId = node.inputs[0].value;
    if (!inventoryId) return null;

    const inventory:StoredInventory|undefined = useInventoriesStore.getState().inventories.get(inventoryId);
    if (!inventory) return null;

    switch (outputIdx) {
        case 0:
            if (!inventory.slots) return [];
            return inventory.slots;
        default:
            return null
    };
};

async function computeInputItem(node:StoredNode, outputIdx:number) {
    const itemId = node.inputs[0].value;
    if (!itemId) return null;

    const item:StoredItem|undefined = useItemsStore.getState().items.get(itemId);
    if (!item) return null;

    const getData = async (dataId:string, type:string|undefined) => {
        if (!dataId || !type || type==="") return null;

        // to_do replace api fetch with zustand store access for item.data
        switch (type) {
            case "text":
            case "json":
                return getItemData(dataId)
                .then((response) => {
                    return response
                });

            case "table":
                return getTable(dataId)
                .then((response) => {
                    return response
                });

            default:
                return null;
        };
    };

    switch (outputIdx) {
        case 0:
            return item.customProps
        case 1:
            if (!item.data || !(item.data?.size > 0)) return null;
            const dataArr = [...item?.data];
            if (!dataArr[0] || !dataArr[0][0]) return null;

            return getData(dataArr[0][0], item?.type)
            .then((data) => {
                return data
            });

        default:
            return null
    };
};


function computeInputPrimitive(node:StoredNode, outputIdx:number) {
    const primitive = node.inputs[0].value;
    if (!primitive || primitive==="") return null;

    switch (primitive) {
        case "golden_ratio":
            return 1.618033988749
        case "e":
            return 2.718281828459
        case "pi":
            return 3.141592653589
    }
};


function computeInputUrl(node:StoredNode) {
    const url = node.inputs[0].value;
    if (!url || (typeof(url)!=="string")) return null;

    const response = getUrl(url);
    return response;
};