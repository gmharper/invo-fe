import { memo } from "react";

import { Menu, MenuBasic } from "@/components/style";
import { useMenusStore, useUserStore } from "@/state";
import { generateId } from "@/schema/generateId";

const { addDashboardTab, deleteDashboardTab } = useUserStore.getState();
const { openMenu } = useMenusStore.getState();

const DashboardTabOptionsMenu = memo(function DashboardTabOptionsMenu({ menu }:{ menu:any }) {
    const dashboardTabOptions = useMenusStore(s => s.menus.get('dashboardTabOptions'));

    if (!dashboardTabOptions || !dashboardTabOptions.props) return <></>;
    const props = dashboardTabOptions.props;
    if (!props.hasOwnProperty('id') || props.id===null || props.id===undefined) return <></>;

    const { id, name } = props;

    const entries = {
        'add_tab':      { id:'add_tab', name:'Add tab', onClick:(_props:any) => { 
            const _id = generateId();

            addDashboardTab(_id); 
        } },
        'rename_tab':   { id:'rename_tab', name:'Rename tab', 
            onClick:(_props:any) => { 
                openMenu('rename', 
                { open:true, el:null, props:{ heading:`Rename ${name}`, name }, onClick:(_props:any) => {} }) 
            } 
        },
        'duplicate_tab':    { id:'duplicate_tab', name:'Duplicate tab', onClick:(_props:any) => {} },
        
        'div1':         { name:'Divider' },
        'clear_tab':    { id:'clear_tab', name:'Clear tab', onClick:(_props:any) => { } },
        'delete_tab':   { id:'delete_tab', name:'Delete tab', onClick:(_props:any) => { deleteDashboardTab(id) } }
    };

    return (
        <Menu id={'dashboardTabOptions'} menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default DashboardTabOptionsMenu;