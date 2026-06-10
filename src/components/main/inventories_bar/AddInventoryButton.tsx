import { useContext, type Dispatch, type SetStateAction } from 'react';
import { Tooltip } from 'react-tooltip';

function AddInventoryButton({ openNewInventoryMenu }:{
    openNewInventoryMenu:Function
}) {
    return (
        <button id='new_inventory_button' 
            className='w-16 h-full rounded-t-full bg-white content-center'
            onClick={() => { openNewInventoryMenu(true) }}
            data-tooltip-id='add_inventory_tooltip' data-tooltip-content='Create New Inventory'
        >
            <p className='font-bold text-black'>+</p>
            <Tooltip id='add_inventory_tooltip' place='bottom'/>
        </button>
    )
};

export default AddInventoryButton;