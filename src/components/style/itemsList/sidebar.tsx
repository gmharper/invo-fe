import {
    MoveItemUp,
    MoveItemDown,
    OpenItemOptions,
    AddItem,
    RemoveItem
} from './buttons';

function ItemsListSidebar({ 
    buttons, 
    handleAddItem=()=>{}, 
    handleRemoveItem=()=>{}, 
    handleMoveUp=()=>{}, 
    handleMoveDown=()=>{},
    handleOpenOptions=()=>{},
    styling
}:{
    buttons:Array<string>,
    handleAddItem?:Function,
    handleRemoveItem?:Function,
    handleMoveUp?:Function,
    handleMoveDown?:Function,
    handleOpenOptions?:Function,
    styling?:string
}):React.JSX.Element {
    if (!buttons || buttons.length < 1) return <></>;
    return (
        <div className={'flex flex-col space-y-1 ' +styling}>
        { buttons.map((button:string) => {
            return (
                (button==='move')? 
                <div className='flex flex-col'>
                    <MoveItemUp handleMoveUp={handleMoveUp} />
                    <MoveItemDown handleMoveDown={handleMoveDown} />
                </div>
                : (button==='add')? <AddItem handleAddItem={handleAddItem} />
                : (button==='remove')? <RemoveItem handleRemoveItem={handleRemoveItem} />
                : (button==='options')? <OpenItemOptions handleOpenOptions={handleOpenOptions} />
                : <></>
            )
        })}
        </div>
    )
};

export default ItemsListSidebar;