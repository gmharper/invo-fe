// STATE
import { useMenusStore } from "@/state";
const { openMenu } = useMenusStore.getState();

const DashboardPanels:Array<any> = [
    { id:'directories', name:'Directories', hoverable:true, onHover:(e:any) => { openMenu('dashboardAddDirectory', { el:e.currentTarget, open:true })} },
    { id:'favourites', name:'Favourites' },

    { name:'Divider' },
    { id:'inventory', name:'Inventory' },
    { id:'item', name:'Item' },
    { id:'machine', name:'Machine' },
    { id:'workflow', name:'Workflow' },
    { id:'tools', name:'Tools', hoverable:true, onHover:(e:any) => {} },

    { name:'Divider' },
    { id:'profile', name:'Profile' },
    { id:'notifications', name:'Notifications' },
    { id:'settings', name:'Settings' },

    { name:'Divider' },
    { id:'calendar', name:'Calendar' },
    { id:'notes', name:'Notes' },
    { id:'time', name:'Time' },
    { id:'lofi', name:'Lo-fi player' },
    
    { name:'Divider' },
    { id:'search', name:'Search' },
    { id:'browser', name:'Browser' },
    { id:'copilot', name:'Copilot' },
    { id:'documentation', name:'Documentation' },
];

export default DashboardPanels;