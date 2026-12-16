import { memo } from "react";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { getIconComponent } from "@/types/directoryTypes";

// STATE
import { useDashboardStore } from "@/state";
const { setProperty } = useDashboardStore.getState();

const iconStyling = 'flex max-w-4 w-4 max-h-4 h-4';

const DashboardAddDirectoryMenu = memo(function DashboardAddDirectoryMenu({ menu }:{ menu:any }) {
    const entries = {
        'collections':  { id:'collections', name:'Collections', icon:getIconComponent('collections', iconStyling) },
        'inventories':  { id:'inventories', name:'Inventories', icon:getIconComponent('inventories', iconStyling) },
        'items':        { id:'items', name:'Items', icon:getIconComponent('items', iconStyling) },
        'machines':     { id:'machines', name:'Machines', icon:getIconComponent('machines', iconStyling) },
        'workflows':    { id:'workflows', name:'Workflows', icon:getIconComponent('workflows', iconStyling) },
        'nodegroups':   { id:'nodegroups', name:'Nodegroups', icon:getIconComponent('nodegroups', iconStyling) }
    };

    return (
        <Menu id={'dashboardAddDirectory'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([key, entry]:[key:string, entry:any]) => {
                    return (
                        <MenuEntry
                            text={entry.name}
                            icon={entry.icon}
                            onClick={(_props:any, e:any) => { setProperty('addingPanel', { e, type:key, name:entry.name }); }}
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
});

export default DashboardAddDirectoryMenu;