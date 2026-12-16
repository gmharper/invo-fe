import { generateId } from "@/schema/generateId";

import { 
    uploadJson, 
    uploadCsv, 
    uploadTsv, 
    uploadXlsx, 
    uploadTxt 
} from "./";

// STATE
import { useItemsStore, useItemsJsonStore, useTablesStore, useUserStore } from "@/state";
const { addItem, setItemData } = useItemsStore.getState();
const { addItemJson } = useItemsJsonStore.getState();
const { addTable } = useTablesStore.getState();

export default async function uploadToItem(type:string, _id?:string|null|undefined) {
    if (!type) return;
    let newId = generateId();
    const userId = useUserStore.getState()._id;

    const createItem = (data:any, type:string) => {
        const dataId = generateId();

        const newItem = {
            _id: newId,
            name: `New ${type} item`,
            author: userId ?? "",
            data: new Map([[dataId, { name:"Data", type, path:null }]])
        };

        addItem(newId, newItem);
        setData(dataId, data, type);
    };

    const setItem = (data:any, type:string) => {
        if (!_id || !data) return;

        const dataId = generateId();
        const itemData = { name:"Data", type, path:null };

        setItemData(_id, dataId, itemData);
        setData(dataId, data, type);
    };

    const setData = (_id:string, data:any, type:string) => {
        switch (type) {
            case "json":
                addItemJson(_id, data);
                break;
            case "table":
                addTable(_id, data);
                break;
        };
    };

    switch (type) {
        case 'json':
            return uploadJson()
                .then((data:any) => {
                    if (!data) return null;
                    if (_id) setItem(data, 'json')
                    else createItem(data, 'json');
                    return newId;
                })
        case 'csv':
            return uploadCsv()
                .then((data:any) => {
                    if (!data) return null;
                    if (_id) setItem(data, 'table')
                    else createItem(data, 'table');
                    return newId;
                })
        case 'tsv':
            return uploadTsv()
                .then((data:any) => {
                    if (!data) return null;
                    if (_id) setItem(data, 'table')
                    else createItem(data, 'table');
                    return newId;
                })
        case 'xlsx':
            return uploadXlsx()
                .then((data:any) => {
                    if (!data) return null;
                    if (_id) setItem(data, 'table')
                    else createItem(data, 'table');
                    return newId
                })
        case 'txt':
            return uploadTxt()
                .then((data:any) => {
                    if (!data) return null;
                    if (_id) setItem(data, 'json')
                    else createItem(data, 'json');
                    return newId
                })
    };

    return null;
}