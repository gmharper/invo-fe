// IMPORTS

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { Tooltip } from "react-tooltip";

import { permissionTypes } from "@/types";

function PermissionsMenu({ menu }:{ menu:any }) {
    return (
        <>
            <Menu id={'permissions'} menu={menu}>
                <div className='flex flex-col w-40'>
                {
                    permissionTypes.map((permission:any) =>
                        <MenuEntry text={permission.name} keepOpen={true} />
                    )
                }
                </div>
            </Menu>

            <Tooltip id='permissions_tooltip' place='right' className='max-w-64'/>
        </>
    )
};

export default PermissionsMenu;