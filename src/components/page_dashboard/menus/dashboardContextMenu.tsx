import { memo } from "react";

import { Menu } from "@/components/style";

// STATE
import { useMenusStore } from "@/state";
import { ArrowRight } from "@mui/icons-material";
const { openMenu } = useMenusStore.getState();

const DashboardContextMenu = memo(function DashboardContextMenu({ menu }:{ menu:any }) {
    // to_do: convert to entries system
    // const entries = {
    //     'add_panel':    { id:'add_panel', name:'Add panel' }
    // };

    return (
        <Menu id={'dashboardContext'} menu={menu}>
            <div className='flex flex-col w-40'>
                { /* ADD NODE */ }
                <div className='flex flex-row w-full h-6 items-center rounded-sm hovered'
                    onMouseEnter={(e:any) => { 
                        e.stopPropagation();
                        openMenu('dashboardAddPanel', { open:true, el:e.currentTarget }) 
                    }}
                >
                    <p className='flex w-full h-full text-xs items-center px-1 select-none'>Add panel</p>
                    <div className='flex-1' />
                    <ArrowRight />
                </div>
            </div>
        </Menu>
    )
});

export default DashboardContextMenu;