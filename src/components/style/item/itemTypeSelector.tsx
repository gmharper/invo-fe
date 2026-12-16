import { memo } from "react";

import { itemTypes, getIconComponent } from "@/types/itemTypes";

import { ArrowDropDown } from "@mui/icons-material";

// STATE
import { useMenusStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

const ItemTypeSelector = memo(function ItemTypeSelector({ itemId, selectedType='any', showName=true, styling='', onSelect }:{
    itemId:string|null,
    selectedType:string|null,
    showName?:boolean,
    styling?:string,
    onSelect?:(type:string) => void
}) {
    return (
        <div className={'panel2 flex flex-row h-full rounded-md ring-1 px-1 items-center cursor-pointer space-x-1 ' +styling}
            onClick={(e) => { 
                if (!itemId) return;
                toggleMenu('itemTypes', { el:e.currentTarget, id:itemId, onClick:onSelect });
            }}
        >
            { selectedType &&
                getIconComponent(selectedType, 'icon flex min-w-4 max-w-4 min-h-4 max-h-4')
            }
            { (showName && selectedType) && <p className='text flex w-full h-full text-sm items-center truncate select-none'>{ itemTypes.hasOwnProperty(selectedType)? itemTypes[selectedType].name : '' }</p>}
            <div className='flex-1' />
            <ArrowDropDown />
        </div>
    )
});

export default ItemTypeSelector;