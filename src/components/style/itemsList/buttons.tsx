import { PlusIcon, MinusIcon, ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

let buttonStyling = 'flex w-4 h-4 p-[1px] bg-white items-center justify-center cursor-pointer ';

function MoveItemUp({ handleMoveUp }:{
    handleMoveUp:Function
}):React.JSX.Element {
    return (
        <div className={buttonStyling +'rounded-t-sm'}
            onClick={() => { handleMoveUp() }}
        >
            <ChevronUpIcon className='text-black'/>
        </div>
    )
};

function MoveItemDown({ handleMoveDown }:{
    handleMoveDown:Function
}):React.JSX.Element {
    return (
        <div className={buttonStyling +'rounded-b-sm'}
            onClick={() => { handleMoveDown() }}
        >
            <ChevronDownIcon className='text-black'/>
        </div>
    )
};

function OpenItemOptions({ handleOpenOptions }:{
    handleOpenOptions:Function
}):React.JSX.Element {
    return (
        <div className={buttonStyling +'rounded-sm'}
            onClick={() => { handleOpenOptions() }}
        >
        </div>
    )
};

function AddItem({ handleAddItem }:{
    handleAddItem:Function
}):React.JSX.Element {
    return (
        <div className={buttonStyling +'rounded-sm'}
            onClick={() => { handleAddItem() }}
        >
            <PlusIcon className='text-black' />
        </div>
    )
};

function RemoveItem({ handleRemoveItem }:{
    handleRemoveItem:Function
}):React.JSX.Element {
    return (
        <div className={buttonStyling +'rounded-sm'}
            onClick={() => { handleRemoveItem() }}
        >
            <MinusIcon className='text-black' />
        </div>
    )
};


export {
    MoveItemUp,
    MoveItemDown,
    OpenItemOptions,
    AddItem, 
    RemoveItem
};