import { useEffect } from "react";

import { primitiveTypes } from "@/types/primitiveTypes";

import { Menu, MenuEntry } from "@/components/style";

import { bodyStyling, colStyling, entryStyling, pStyling } from "@/components/style/menuStyling";

// STATE
import { useMenusStore } from "@/state";
const { closeMenu } = useMenusStore.getState();

function PrimitiveTypesMenu({ menu }:{
    menu:any
}):React.JSX.Element {
    return (
        <Menu id={'primitiveTypes'} menu={menu}>
            <div className={colStyling}>
            { Object.entries(primitiveTypes).map(([key, value]:[key:string, value:any]) =>
                <MenuEntry 
                    id={'primitiveTypes'}
                    styling='h-6'
                    textStyling='text-xs'
                    text={value.name}
                />
            )}
            </div>
        </Menu>
    )
};

export default PrimitiveTypesMenu;