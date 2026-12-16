import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";
import { useMenusStore, useUserStore } from "@/state";

const { addDashboardTab, deleteDashboardTab } = useUserStore.getState();
const { openMenu } = useMenusStore.getState();

const DashboardTabOptionsMenu = memo(function DashboardTabOptionsMenu({ menu }:{ menu:any }) {
    const dashboardTabOptions = useMenusStore(s => s.menus.get('dashboardTabOptions'));

    if (!dashboardTabOptions || !dashboardTabOptions.props) return <></>;
    const props = dashboardTabOptions.props;
    if (!props.hasOwnProperty('idx') || (props.idx===undefined)) return <></>;

    const { idx, name } = props;

    const entries = {
        'add_tab':      { id:'add_tab', name:'Add tab', onClick:(props:any) => { addDashboardTab(idx +1, null) } },
        'rename_tab':   { id:'rename_tab', name:'Rename tab', 
            onClick:(props:any) => { 
                openMenu('rename', 
                { open:true, el:null, props:{ heading:`Rename ${name}`, name }, onClick:(props:any) => {} }) 
            } 
        },
        'duplicate_tab':    { id:'duplicate_tab', name:'Duplicate tab', onClick:(props:any) => {} },
        
        'div1':         { name:'Divider' },
        'clear_tab':    { id:'clear_tab', name:'Clear tab', onClick:(props:any) => { } },
        'delete_tab':   { id:'delete_tab', name:'Delete tab', onClick:(props:any) => { deleteDashboardTab(idx) } }
    };

    return (
        <Menu id={'dashboardTabOptions'} menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default DashboardTabOptionsMenu;