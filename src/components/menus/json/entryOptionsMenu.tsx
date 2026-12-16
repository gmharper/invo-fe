import { memo } from "react";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { ContentCopy, ContentPaste } from "@mui/icons-material";

// STATE
import { useMenusStore, useItemsJsonStore } from "@/state";
const { deleteEntry } = useItemsJsonStore.getState();

const iconStyling = 'flex max-w-4 w-4 max-h-4 h-4';

const entries:Record<string, any> = {
    'add_above':        { id:'add_above', name:'Add entry above', icon:<PlusIcon className={iconStyling} />,
        onClick:() => {}
    },
    'add_below':        { id:'add_below', name:'Add entry below', icon:<PlusIcon className={iconStyling} />,
        onClick:() => {}
    },

    'div1':             { name:'Divider' },
    'create_inventory': { id:'create_inventory', name:'Create inventory from entry', icon:<PlusIcon className={iconStyling} />,
        onClick:() => {}
    },
    'create_item':      { id:'create_item', name:'Create item from entry', icon:<PlusIcon className={iconStyling} />,
        onClick:() => {}
    },

    'div2':             { name:'Divider'},
    'copy':             { id:'copy', name:'Copy', icon:<ContentCopy className={iconStyling} />,
        onClick:() => {}
    },
    'paste':            { id:'paste', name:'Paste', icon:<ContentPaste className={iconStyling} />,
        onClick:() => {}
    },

    'div3':             { name:'Divider' },
    'clear':            { id:'clear', name:'Clear child entries',
        onClick:() => {}
    },
    'delete':           { id:'delete_entry', name:'Delete entry', icon:<XMarkIcon className={iconStyling} />,
        onClick:() => {}
    }
};

const JsonEntryOptionsMenu = memo(function JsonEntryOptionsMenu({ menu }:{ menu:any }) {
    const jsonEntryOptionsMenu = useMenusStore(s => s.menus.get('jsonEntryOptions'));

    return (
        <Menu id={'jsonEntryOptions'} menu={menu}>
            <div className='flex flex-col w-50'>
            {
                jsonEntryOptionsMenu && jsonEntryOptionsMenu.entries && Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider flex w-full h-[1px]'/>
                    
                    if (!jsonEntryOptionsMenu.entries?.includes(key)) return <></>;

                    return (
                        <MenuEntry 
                            text={value.name} 
                            icon={value.icon}
                        />
                    )
                })
            }
            </div>
        </Menu>
    )
});

export default JsonEntryOptionsMenu;