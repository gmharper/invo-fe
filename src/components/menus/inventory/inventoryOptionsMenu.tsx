// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import InventorySortByMenu from "./inventorySortByMenu.js";
import { ArrowDownTrayIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

// STATE
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state";
import { ArrowRight } from "@mui/icons-material";
const { addInventory, clearInventory, deleteInventory } = useInventoriesStore.getState();
const { openMenu, toggleMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();

// TYPES
const sorts:any = {
    'type':             { id: 'type', name: 'Type' },
    'name':             { id: 'name', name: 'Name' },
    'completed':        { id: 'completed', name: 'Is Completed' },
    'rating':           { id: 'rating', name: 'Rating' },
    'date_modified':    { id: 'date_modified', name: 'Date Modified' },
    'author':           { id: 'author', name: 'Author' },
    'date_created':     { id: 'date_created', name: 'Date Created' },

    'date_due':         { id: 'date_due', name: 'Date due' },
    'progress':         { id: 'progress', name: 'Progress' },
    'priority':         { id: 'priority', name: 'Priority' },

    'comments_count':   { id: 'comments_count', name: 'Number of comments' },
    'cloned_count':     { id: 'cloned_count', name: 'Number of clones' }
};

const iconStyling='icon flex max-w-4 w-4 max-h-4 h-4 select-none'

function InventoryOptionsMenu({ menu }:{
    menu:any
}):React.JSX.Element {
    const inventoryOptionsMenu = useMenusStore(s => s.menus.get('inventoryOptions'));

    const entries:Record<string,any> = {
        'create_empty':             { name: 'Create empty inventory', icon:<PlusIcon className={iconStyling} />,
            onClick: (props:any) => { 
                const id = crypto.randomUUID();
                addInventory(id, null); 
                setProperty('pageInventoryProps', { selectedInventory:id });
            }
        },
        'create_new':               { name: 'Create new inventory', icon:<PlusIcon className={iconStyling} />,   
            onClick: (props:any) => { toggleMenu('createInventory', { el:null }); }
        },

        'div1':                     { name: 'Divider' },
        'sort_by':                  { name: 'Sort by', icon2:<ArrowRight className={iconStyling} /> },
        
        'div2':                     { name: 'Divider' },
        'convert_all_to_json':      { name: 'Convert all to json' },
        'download_as_csv':          { name: 'Download as csv', icon:<ArrowDownTrayIcon className={iconStyling} /> },
        'download_as_json':         { name: 'Download as json', icon:<ArrowDownTrayIcon className={iconStyling} /> },

        'rename':                   { name: 'Rename', icon:null,
            onClick: () => {}
        },

        'div3':                     { name: 'Divider' },
        'clear_inventory':          { name: 'Clear Inventory', icon:<XMarkIcon className={iconStyling} />, 
            onClick: (props:any) => { 
                openMenu('confirm', { open:true, el:null, 
                    props: { 
                        ...inventoryOptionsMenu?.props, 
                        heading: `Clear ${inventoryOptionsMenu?.props?.name ?? ""}`,
                        msg:`Are you sure you want to clear this inventory of all its contents?\n(This cannot be reversed. Items will not be deleted)` 
                    },
                    onClick:(props:any) => {}
                });
            }
        },
        'delete_inventory':         { name: 'Delete inventory', icon:<XMarkIcon className={iconStyling} />, 
            onClick: (props:any) => { 
                openMenu('confirm', { open:true, el:null, 
                    props: { 
                        ...inventoryOptionsMenu?.props, 
                        heading: `Delete ${inventoryOptionsMenu?.props?.name ?? ""}`,
                        msg:`Are you sure you want to delete this inventory?\n(This cannot be reversed. Items will not be deleted)`
                    },
                    onClick:(props:any) => {
                        setProperty('pageInventoryProps', { selectedInventory:null });
                        deleteInventory(props?.id); 
                    }
                })
            }
        },
        'delete_inventory_full':    { name:'Delete inventory and items', icon:<XMarkIcon className={iconStyling} />,
            onClick:(props:any) => {
                openMenu('confirm', { open:true, el:null, 
                    props: {
                        heading: `Delete ${inventoryOptionsMenu?.props?.id ?? ""} and Items`,
                        msg:`Are you sure you want to delete this inventory and all of it's contained items?\n(This cannot be reversed.)`
                    },
                    onClick:(props:any) => {
                        
                    }
                })
            }
        }
    };

    return (
        <Menu id={'inventoryOptions'} menu={menu}>
            <div className={'flex flex-col'}>
            { 
                Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider h-[1px]' />

                    return <MenuEntry 
                        text={value.name}
                        icon={value.icon}
                        icon2={value.icon2}
                        textStyling='text-xs'
                        onClick={value.onClick}
                        props={inventoryOptionsMenu?.props ?? {}}
                    />
                })
            }  
            </div>

        </Menu>
    )
};

export default InventoryOptionsMenu;