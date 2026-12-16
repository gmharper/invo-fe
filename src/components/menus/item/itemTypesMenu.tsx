import { Menu, MenuEntry } from "@/components/style";

// STATE
import { useMenusStore } from "@/state";
const { closeMenu } = useMenusStore.getState();

import { getIconComponent, itemTypes } from "@/types/itemTypes";

import { bodyStyling, colStyling, entryStyling, pStyling } from "@/components/style/menuStyling";

function ItemTypesMenu({ menu }:{
    menu:any
}):React.JSX.Element {
    const selectedType = useMenusStore(s => s.menus.get('itemTypes')?.id);

    const itemTypesMenu = useMenusStore.getState().menus.get('itemTypes');

    return (
        <Menu id={'itemTypes'} menu={menu}>
            <div className={colStyling +'w-50'}>
            { Object.entries(itemTypes).map(([key, value]:[key:string, value:any]) =>
                <MenuEntry id={'itemTypes'}
                    isSelected={selectedType===key} styling='flex h-6' textStyling='text-sm'
                    text={value.name} 
                    icon={getIconComponent(key, 'icon flex max-w-4 w-4 h-full justify-center items-center pointer-events-none select-none')} 
                    onClick={() => { 
                        if (!itemTypesMenu || !itemTypesMenu.onClick) return;

                        itemTypesMenu?.onClick(key);
                    }}
                />
            )}
            </div>
        </Menu>
    )
};

export default ItemTypesMenu;