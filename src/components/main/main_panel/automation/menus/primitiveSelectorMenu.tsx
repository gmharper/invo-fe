import { memo, useEffect, useRef, useState } from "react";
import { Z } from "@/tools";

import { bodyStyling, colStyling, entryStyling, selectedStyling, pStyling, Search } from "@/components/style/menuStyling";
import { useItemsStore, useMenusStore, type ItemPartial } from "@/state";

const { closeMenu } = useMenusStore.getState();

const primitives = {
    'Pi': Math.PI,
    'e': Math.exp(1)
};

const ItemSelectorMenu = memo(function ItemSelectorMenu({ menu, selectItem, selectedItem }:{
    menu:any,
    selectItem?:(itemId:string) => void,
    selectedItem?:string|null
}):React.JSX.Element {
    const { open, el } = useMenusStore(s => s.menus['itemSelector']);
    const searchRef = useRef<HTMLElement|null>(null);

    const [selectedPrimitive, setSelectedPrimitive] = useState('Pi')

    useEffect(() => {
        if (open) { 
            menu.openMenu(el);
            if (searchRef.current) searchRef.current.focus();
        }
        else menu.closeMenu();
    }, [open]);

    return (
        <div className={bodyStyling +'w-[300px]'}
            style={{
                visibility: menu.open? 'visible' : 'hidden',
                zIndex: Z['canvas_menus'],
                ...menu.floatingStyles
            }}
            ref={menu.refs.setFloating}
            { ...menu.getFloatingProps() }        
        >
            <div className={colStyling}>
                <div className={colStyling +'max-h-80 h-80 overflow-y-scroll'}>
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
            </div>
        </div>
    )
});

export default ItemSelectorMenu;