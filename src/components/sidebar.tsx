import { useContext, useEffect, useState } from "react";
import { AppContext } from "@/App";
import { getPathName } from "@/scripts/utility";

// COMPONENTS
import { NavLink, useLocation, useNavigate } from "react-router";
import { Tooltip } from "react-tooltip";
import { FloatingPortal } from "@floating-ui/react";
import { 
    ArrowDropDown, ArrowRight, FirstPage, LastPage,
    BookOutlined, Category, DashboardOutlined, LocalMallOutlined, MemoryOutlined, PolylineOutlined, QueryStats 
} from "@mui/icons-material";
import { CalendarDaysIcon, MagnifyingGlassIcon, Squares2X2Icon, StarIcon, WrenchIcon } from "@heroicons/react/24/outline";

// STATE
import { useUIStore } from "@/state";
import type { SidebarPanel } from "@/state/uiStore";
const { setPanel, setProperty } = useUIStore.getState();

const navlinkStyling = 'flex flex-row white items-center';
const buttonStyling = 'flex w-9 h-9 rounded-sm ring-1 ring-zinc-600 items-center justify-center p-1 ';
const iconStyling = 'flex min-w-5 max-w-5 max-h-5 h-full items-center ';

const selectedStyling = (selected:string|null, tab:string):string => {
    if (selected===tab) return '';
    return '';
};


function SideBar():React.JSX.Element {
    const { loggedInUsername } = useContext(AppContext);
    
    const navigate = useNavigate();
    const destination = getPathName(useLocation());
    
    const sidebarPanel:SidebarPanel|undefined = useUIStore(s => s.sidebarPanel);

    const [panelWidth, setPanelWidth] = useState<number>(256);
    //const toolsOpen:boolean|undefined = sidebarPanel?.tools_open;
    //const directoryOpen:boolean|undefined = sidebarPanel?.directory_open;
    const selectedDirectory:string|null|undefined = useUIStore(s => s.pageDirectoryProps?.selected_directory);

    const showLabels:boolean = false;

    const panelResize = (dx:number) => {
        setPanelWidth(panelWidth +dx);
        setPanel('sidebar', { width: panelWidth +dx });
    };

    const _on_tab_selected = (key:string, tab:any) => {
        setPanel('sidebarPanel', { selected: key });

        switch (key) {
            case "tools":
                navigate("/tools");
                break;
            case "directory":
                if (!selectedDirectory) navigate("/directory/inventories")
                else navigate(`directory/${selectedDirectory}`)
                break;
            default:
                if (tab && tab.goto) navigate(tab.goto);
        }
    }

    useEffect(() => {
        if (!sidebarPanel) return;

        setPanelWidth(sidebarPanel.width ?? 256);
    }, []);

    useEffect(() => {
        if (sidebarPanel?.expanded) setPanelWidth(sidebarPanel?.width ?? 256)
        else setPanelWidth(0);
    }, [sidebarPanel?.expanded]);

    const getIconColor = (tab:string):string => {
        return destination[1]===tab? "white" : "var(--icon)"
    };

    const entries:Record<string, any> = {
        'dashboard':    { 
            name: 'Dashboard', goto: "/dashboard", icon: <DashboardOutlined className={iconStyling} style={{ color: getIconColor("dashboard") }} /> 
        },
        'inventory':    { 
            name: 'Inventory', goto: `/inventory`, icon: <Squares2X2Icon className={iconStyling} style={{ color: getIconColor("inventory") }} /> 
        },
        'item':         { 
            name: 'Item', goto: "/item", icon: <Category className={iconStyling} style={{ color: getIconColor("item") }} /> 
        },
        'nodegraph':    { 
            name: 'Nodegraph', goto: "/nodegraph", icon: <PolylineOutlined className={iconStyling} style={{ color: getIconColor("nodegraph") }} /> 
        },
        'automation':   { 
            name: 'Automation', goto: "/automation", icon: <MemoryOutlined className={iconStyling} style={{ color: getIconColor("automation") }} /> 
        },
        'insights':     { 
            name: 'Insights', goto: "/insights", icon: <QueryStats className={iconStyling} style={{ color: getIconColor("insights") }} /> 
        },
        'scheduler':    { 
            name: 'Scheduler', goto: "/scheduler", icon: <CalendarDaysIcon className={iconStyling} style={{ color: getIconColor("scheduler") }} /> 
        },
        'tools':        { 
            name: 'Tools', icon: <WrenchIcon className={iconStyling} style={{ color: getIconColor("dashboard") }} />
        },
        // 'tools_list':   { 
        //     name: 'Tools' 
        // } ,

        'div1':         { 
            name: 'Divider' 
        },
        'directory':    { 
            name: 'Directory', goto:"/directory", icon: <BookOutlined className={iconStyling} style={{ color: getIconColor("dashboard") }} />
        },
        // 'directories':  { name: 'Directories' },
        'favourites':   { 
            name: 'Favourites', goto: `/${loggedInUsername}/favourites`, icon: <StarIcon className={iconStyling} style={{ color: getIconColor("favourites") }} /> 
        },

        'div2':         { 
            name: 'Divider' 
        },

        'browse':       { 
            name: 'Browse', goto: "/browse", icon: <LocalMallOutlined className={iconStyling} style={{ color: getIconColor("dashboard") }} /> 
        },
        'search':       { 
            name: 'Search', goto: "/search", icon: <MagnifyingGlassIcon className={iconStyling +'p-1'} style={{ color: getIconColor("dashboard") }} /> 
        }
    };

    const tools:Record<string, any> = {
        'api_assistant':    { name:'Api assistant', goto: "tools/api_assistant" }
    };

    const directories:Record<string, any> = {
        'collections':  { name: 'Collections', goto: `/${loggedInUsername}/collections` },
        'inventories':  { name: 'Inventories', goto: `/${loggedInUsername}/inventories` },
        'items':        { name: 'Items', goto: `/${loggedInUsername}/items` },
        'machines':     { name: 'Machines', goto: `/${loggedInUsername}/machines` },
        'workflows':    { name: 'Workflows', goto: `/${loggedInUsername}/workflows` },
        'nodegroups':   { name: 'Nodegroups', goto: `/${loggedInUsername}/nodegroups` }
    };

    return (
        <div className='relative flex flex-col py-4 px-1 space-y-1'>
            <div className='flex w-6 h-6 items-center justify-center ring-1 rounded-sm cursor-pointer'
                onClick={() => {
                    setProperty('sidebarPanel', { expanded:!sidebarPanel.expanded});
                }}
            >
                {
                    sidebarPanel.expanded? <FirstPage className='icon flex max-w-4 max-h-4' />
                    : <LastPage className='icon flex max-w-4 max-h-4' />
                }
            </div>

            <div className={'flex flex-col h-full items-center py-2 rounded-r-md overflow-hidden space-y-1 ' +(sidebarPanel.expanded? 'min-w-40 w-40' : 'min-w-10 w-10')}
                style={{ backgroundColor: "rgb(0, 0, 0, 0.8"}}
            >
                { 
                    Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                        if (value.name==='Divider') return <div className='divider flex w-full my-2 '/>

                        switch (key) {
                            // case 'tools_list':
                            //     if (toolsOpen) return (
                            //         <div className='flex flex-col w-full px-1'
                            //             style={{
                            //                 visibility: (sidebarPanel?.expanded && toolsOpen)? 'visible' : 'hidden'
                            //             }}
                            //         >
                            //         {
                            //             Object.entries(tools).map(([key, value]:[key:string, value:any]) =>
                            //                 <div className={'flex w-full h-6 cursor-pointer ml-2'}
                            //                     onClick={() => { 
                            //                         _on_tab_selected("tools", value);
                            //                     }}
                            //                 >
                            //                     <div className={'flex flex-row w-full h-full items-center rounded-sm px-2 ' +(
                            //                         (destination && destination[1]==='tools' && destination[2]===key)? 'selected ' : 'hovered ')}
                            //                     >
                            //                         { showLabels && <p className='text flex w-full h-full text-xs px-2 truncate items-center'>{ value.name }</p> }
                            //                     </div>
                            //                 </div>
                            //             )
                            //         }
                            //         </div>
                            //     )
                            //     break;
                            // case 'directories':
                            //     if (directoryOpen) return (
                            //         <div className='flex flex-col w-full px-1'
                            //             style={{
                            //                 visibility: (sidebarPanel?.expanded && directoryOpen)? 'visible' : 'hidden'
                            //             }}
                            //         >
                            //         { 
                            //             Object.entries(directories).map(([key, value]:[key:string, value:any]) => 
                            //                 <NavLink className={'flex w-full h-6 cursor-pointer ml-2'} to={value.goto}
                            //                     onClick={() => {}}
                            //                 >
                            //                     <div className={'flex flex-row w-full h-full items-center rounded-sm px-2 ' +(
                            //                         (destination[1]===loggedInUsername && destination[2]===key)? 'selected ' : 'hovered ')}
                            //                     >
                            //                         { showLabels && <p className='text flex w-full h-full text-xs px-2 truncate items-center'>{ value.name }</p> }
                            //                     </div>
                            //                 </NavLink>
                            //             )
                            //         }
                            //         </div>
                            //     )
                            //     break;
                            default:
                                return (
                                    <div className={'flex w-full h-7 px-1 cursor-pointer ' } 
                                        onClick={() => {
                                            _on_tab_selected(key, value);
                                        }}
                                        onPointerOver={() => {
                                            const holdingSlot = useUIStore.getState().holdingSlot;
                                            if (holdingSlot) _on_tab_selected(key, value);
                                        }}
                                    >
                                        <div className={'flex flex-row w-full h-full items-center rounded-sm px-1 hovered ' +(
                                            (destination && destination[1]===key && destination[1] !== 'tools')? 'selected ' : '')}
                                            data-tooltip-id='sidebar_button_tooltip' data-tooltip-content={value.name}
                                        >
                                            { value.icon ?? <div className='flex min-w-6 w-6 '/> }
                                            
                                            { sidebarPanel.expanded && <p className={'text flex w-full h-full text-xs px-2 mt-[1px] truncate items-center leading-none select-none '}>{ value.name }</p> }

                                            <div className='flex-1' />

                                            { sidebarPanel.expanded && <p className={'hint flex h-full text-xs px-1 mt-[1px] truncate items-center justify-end leading-none select-none '}>{ value.hint ?? '' }</p> }

                                            { value.alt_icon ?? <></> }

                                            { (destination && destination[1]===key && destination[1] !== 'tools') && <div className='flex w-2 h-2 bg-indigo-300 rounded-full '/> }
                                        </div>
                                    </div>
                                )
                        }
                    })
                }
                <div className='divider flex w-full my-3 '/>
            </div> 

            {/* <PanelResizer setPanel={panelResize}/> */}
            
            <FloatingPortal>
                <Tooltip id='sidebar_button_tooltip' place='right' />
            </FloatingPortal>
        </div>
    )
};

export default SideBar;