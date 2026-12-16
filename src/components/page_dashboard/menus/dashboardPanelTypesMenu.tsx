import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";

const DashboardPanelTypesMenu = memo(function DashboardPanelTypesMenu({ menu }:{ menu:any }) {
    const entries = {
        'inventory':        { id:'inventory', name:'Inventory' },
        'item':             { id:'item', name:'Item' },
        'workflow':         { id:'workflow', name:'Workflow' },
        'schedule':         { id:'schedule', name:'Schedule' },

        'div1':             { name:'Divider' },
        'directory':        { id:'directory', name:'Directory' },
        'favourites':       { id:'favourites', name:'Favourites' },

        'div2':             { name:'Divider' },
        'note':             { id:'note', name:'Note' },
        'documentation':    { id:'documentation', name:'Documentation' },
        'browse':           { id:'browse', name:'Browse' }
    };

    return (
        <Menu id={'dashboardPanelTypes'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([_key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider flex w-full h-[1px]' />

                    return (
                        <MenuEntry 
                            text={value.name}
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
});

export default DashboardPanelTypesMenu;