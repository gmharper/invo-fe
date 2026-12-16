import { primitiveTypes } from "@/types/primitiveTypes";

import { Menu, MenuEntry } from "@/components/style";

import { colStyling } from "@/components/style/menuStyling";

function PrimitiveTypesMenu({ menu }:{
    menu:any
}):React.JSX.Element {
    return (
        <Menu id={'primitiveTypes'} menu={menu}>
            <div className={colStyling}>
            { Object.entries(primitiveTypes).map(([_key, value]:[key:string, value:any]) =>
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