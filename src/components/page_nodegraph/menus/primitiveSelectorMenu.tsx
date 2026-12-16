import { memo, useEffect, useRef, useState } from "react";
import { Z } from "@/tools";

// STATE
const { closeMenu } = useMenusStore.getState();
import { useMenusStore } from "@/state";

import { entryStyling, selectedStyling, pStyling } from "@/components/style/menuStyling";
import Menu from "@/components/style/menu/Menu";

const primitives = {
    'golden_ratio': 1,
    'pi': Math.PI,
    'e': Math.exp(1)
};

const ItemSelectorMenu = memo(function ItemSelectorMenu({ menu, selectItem, selectedItem }:{
    menu:any,
    selectItem?:(itemId:string) => void,
    selectedItem?:string|null
}):React.JSX.Element {
    const searchRef = useRef<HTMLElement|null>(null);

    const [selectedPrimitive, setSelectedPrimitive] = useState('Pi')

    return (
        <Menu id={'primitiveSelector'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(primitives).map(([key, primitive]) =>                         
                    <div className={entryStyling +(selectedItem===key ? 'bg-blue-500' : '')}
                        onClick={(e) => {
                            e.stopPropagation();

                            //selectItem(itemId);
                            closeMenu('primitiveSelector')
                        }}
                    >
                        <p className={pStyling}>{ key }</p>
                    </div>    
                )
            }
            </div>
        </Menu>
    )
});

export default ItemSelectorMenu;