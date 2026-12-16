import { memo } from "react";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { ArrowDownTrayIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { ContentCopy, ContentPaste } from "@mui/icons-material";

// STATE
import { useItemsJsonStore, useMenusStore } from "@/state";
const { clearAllEntries, deleteAllEntries } = useItemsJsonStore.getState();

const iconStyling = 'flex max-w-4 w-4 max-h-4 h-4'

const JsonOptionsMenu = memo(function JsonOptionsMenu({ menu }:{ menu:any }) {
    const jsonOptionsMenu = useMenusStore(s => s.menus.get('jsonOptions'));

    const entries = {
        'copy':                 { id:'copy', name:'Copy', icon:<ContentCopy className={iconStyling} />,
            onClick:(_props:any) => {}
        },
        'paste':                { id:'paste', name:'Paste', icon:<ContentPaste className={iconStyling} />,
            onClick:(_props:any) => {}
        },

        'div1':                 { name:'Divider' },
        'convert_to_table':     { name:'Convert to table',
            onClick:(_props:any) => {}
        },
        'download':             { name:'Download as json', icon:<ArrowDownTrayIcon className={iconStyling} />,
            onClick:(_props:any) => {}
        },

        'div2':                 { name:'Divider' },
        'clear_all':            { name:'Clear all entries', icon:<XMarkIcon className={iconStyling} />,
            onClick:(props:any) => { 
                if (!props || !props.hasOwnProperty('id') || !props.id) return;
                clearAllEntries(props.id); 
            }
        },
        'delete_all':           { name:'Delete all entries', icon:<XMarkIcon className={iconStyling} />,
            onClick:(props:any) => { 
                if (!props || !props.hasOwnProperty('id') || !props.id) return;
                deleteAllEntries(props.id); 
            }
        }
    };

    return (
        <Menu id={'jsonOptions'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([_key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider flex w-full h-[1px]' />

                    return (
                        <MenuEntry 
                            text={value.name}
                            icon={value.icon}
                            onClick={value.onClick}
                            props={jsonOptionsMenu?.props ?? {}}
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
});

export default JsonOptionsMenu;