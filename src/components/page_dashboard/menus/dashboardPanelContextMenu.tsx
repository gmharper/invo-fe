import { memo } from "react";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { ContentCopy, ContentPaste } from "@mui/icons-material";
import { XMarkIcon } from "@heroicons/react/24/outline";

// STATE
import { useDashboardStore, useDashboardPanelsStore, useMenusStore, useUserStore, useDashboardTabsStore } from "@/state";
const { deletePanel } = useDashboardPanelsStore.getState();
const { onPanelDeleted } = useDashboardTabsStore.getState();

const iconStyling = 'flex max-w-4 w-4 max-h-4 h-4';

const DashboardPanelContextMenu = memo(function DashboardPanelContextMenu({ menu }:{ menu:any }) {
    const selectedTab:string|null = useDashboardStore(s => s.selectedTab);
    const props = useMenusStore(s => s.menus.get('dashboardPanelContext')?.props);

    const entries = {
        'change_type':      { id:'change_type', name:'Change panel type',
            onClick:(props:any, e:any) => {}
        },

        'div1':             { name:'Divider' },
        'copy':             { id:'copy', name:'Copy', icon:<ContentCopy className={iconStyling} />,
            onClick:(props:any, e:any) => {}
        },
        'paste':            { id:'paste', name:'Paste', icon:<ContentPaste className={iconStyling} />,
            onClick:(props:any, e:any) => {}
        },

        'div2':             { name:'Divider' },
        'delete_panel':     { id:'delete_panel', name:'Delete panel', icon:<XMarkIcon className={iconStyling} />,
            onClick:(props:any, e:any) => { 
                if (selectedTab===null || selectedTab===undefined) return;

                if (props && props.id) { 
                    deletePanel(props.id);
                    onPanelDeleted(selectedTab, props.id)
                }
            }
        }
    };

    return (
        <Menu id={'dashboardPanelContext'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider flex w-full h-[1px]' />

                    return (
                        <MenuEntry 
                            text={value.name}
                            icon={value.icon}
                            props={props}
                            onClick={value.onClick}
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
});

export default DashboardPanelContextMenu;