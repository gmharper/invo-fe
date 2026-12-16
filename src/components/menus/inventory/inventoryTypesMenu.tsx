import { inventoryTypes, getIconComponent } from "@/types/inventoryTypes";

import { Menu, MenuEntry } from "@/components/style";

// STATE
import { useMenusStore } from "@/state";

function InventoryTypesMenu({ menu }:{
    menu:any
}):React.JSX.Element {
    const inventoryTypesMenu = useMenusStore(s => s.menus.get('inventoryTypes'));

    return (
        <Menu id={'inventoryTypes'} menu={menu}>
            <div className={'flex flex-col w-40'}>
            { Object.entries(inventoryTypes).map(([key, value]:[key:string, value:any]) =>
                <MenuEntry 
                    text={value.name} 
                    icon={getIconComponent(key, 'icon flex w-4 h-4') } 
                    onClick={inventoryTypesMenu?.onClick}
                    props={{ id:key }}
                    keepOpen={true}
                />
            )}
            </div>

        </Menu>
    )
};

export default InventoryTypesMenu;