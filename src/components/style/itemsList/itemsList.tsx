// IMPORTS
import { useState, type Dispatch, type SetStateAction } from "react";

// COMPONENTS


// TYPES
type ListProps = {
    items:Array<any>,
    setItems:Dispatch<SetStateAction<Array<any>>>,
    entryComponent:(item:any) => React.JSX.Element,
};

const primitive_types = {
    'string':       { id: 'string', name: 'String' },
    'number':       { id: 'number', name: 'Number' },
    'boolean':      { id: 'boolean', name: 'Boolean' }
};

function ItemsList({ items=[], setItems, entryComponent }:ListProps):React.JSX.Element {
    const [selectedIdx, setSelectedIdx] = useState(0);
    //const [hoverIdx, setHoverIdx] = useState(-99);

    function handleAddItem(idx:number) {
        const itemsCopy = [...items]

        itemsCopy.push({ name: 'New Item', type: 'string' })

        setItems(itemsCopy)
    };

    function handleRemoveItem(idx:number) {
        const itemsCopy = [...items]

        itemsCopy.splice(idx, 1)
        setItems(itemsCopy)
    };

    function handleMoveItemUp(idx:number) {
        if (idx===0) return

        const itemsCopy:Array<any> = [...items]
        const mockItem = itemsCopy[idx-1]

        itemsCopy[idx-1] = itemsCopy[idx]
        itemsCopy[idx] = mockItem

        setItems(itemsCopy)
        setSelectedIdx(selectedIdx -1)
    };

    function handleMoveItemDown(idx:number) {
        const lastIndex:number = items.length-1

        if (idx===lastIndex) return

        const itemsCopy:Array<any> = [...items]
        const mockItem = itemsCopy[idx+1]

        itemsCopy[idx+1] = itemsCopy[idx]
        itemsCopy[idx] = mockItem
        
        setItems(itemsCopy)
        setSelectedIdx(selectedIdx +1)
    };

    function handleItemNameChange(idx:number, text:string) {
        const itemsCopy:Array<any> = [...items]
        itemsCopy[idx].name = text

        setItems(itemsCopy)
    };

    return (
        <>
            <div className='darker flex flex-col w-full h-full rounded-md ring-1 ring-zinc-800'>
            { items.map((item:any, _idx:number) => 
                entryComponent(item)
            )}
            </div>
        </>
    )
};

export default ItemsList;

