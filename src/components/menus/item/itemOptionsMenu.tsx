import { useContext } from "react";
import { AppContext } from "@/App";

// COMPONENTS
import { Menu, MenuEntry } from '@/components/style';
import { ContentCopy, ContentPaste } from "@mui/icons-material";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

import { useItemsStore, useUsersStore, useMenusStore, useUIStore } from "@/state";
import { generateId } from "@/schema/generateId";
const { openMenu } = useMenusStore.getState();
const { setUserFavourites } = useUsersStore.getState();
const { addItem, deleteItem } = useItemsStore.getState();
const { setProperty } = useUIStore.getState();

const iconStyling = 'icon flex max-w-4 w-4 max-h-4 h-4 select-none';

function ItemOptionsMenu({ menu }:{ menu:any }):React.JSX.Element {
    const { loggedInUsername } = useContext(AppContext);

    const itemOptionsMenu = useMenusStore(s => s.menus.get('itemOptions'));
    const id:string|null|undefined = itemOptionsMenu?.props?.id;

    // const item:any|null|undefined = useItemsStore(s => {
    //     if (!id || !s.items.has(id)) return null;

    //     const item = s.items.get(id);
    //     if (!item) return null;

    //     return item;
    // });

    const isFavourited:boolean|null|undefined = useUsersStore(s => {
        if (!id || !loggedInUsername || !s.users.has(loggedInUsername)) return null;

        const user = s.users.get(loggedInUsername);

        return (user?.favourites?.items?.has(id));
    });

    const entries:Record<string,any> = {
        'create_empty':         { id:'create_empty', name:'Create empty item', icon:<PlusIcon className={iconStyling} />,
            onClick: (_props:any) => {
                const _id = generateId();

                addItem(_id, null);
                setProperty('pageItemProps', { 'selectedItem':_id });
            }
        },
        'create_item':          { id:'create_item', name:'Create new item', icon:<PlusIcon className={iconStyling} />,
            onClick: (_props:any) => { openMenu('createItem', { open:true, el:null }); }
        },

        'div1':                 { name: 'Divider' },
        'send_to_inventory':    { id:'send_to_inventory', name: 'Send to Inventory', onClick:(_props:any) => {} },
        'copy_to_inventory':    { id:'copy_to_inventory', name: 'Copy to Inventory', onClick:(_props:any) => {} },

        'div2':                 { name: 'Divider' },
        'favourite':            { id:'favourite', name: isFavourited? 'Remove from favourites' : 'Add to favourites', onClick:(_props:any) => {
            if (!loggedInUsername || !id) return;

            setUserFavourites(loggedInUsername, 'items', id);
        } },

        'convert_to_json':      { id:'convert_to_json', name: 'Convert to Json', onClick:(_props:any) => {} },
        'set_custom_props':     { id:'set_custom_props', name: 'Set custom props', onClick:(_props:any) => {} },

        'div3':                 { name: 'Divider' },
        'copy_contents':        { id:'copy_contents', name: 'Copy slot contents', icon: <ContentCopy className={iconStyling} />, 
            onClick: (_props:any) => {} },
        'paste_contents':       { id:'paste_contents', name: 'Paste slot contents', icon: <ContentPaste className={iconStyling} />, 
            onClick: (_props:any) => {} },

        'rename':               { id:'rename', name:'Rename', icon:null,
            onClick: () => {}
        },

        'div4':                 { name: 'Divider' },
        'clear_item':           { id:'clear_item', name: 'Clear item', icon: <XMarkIcon className={iconStyling} />,
            onClick: (_props:any) => {} 
        },
        'delete_item':          { id:'delete_item', name: 'Delete item', icon: <XMarkIcon className={iconStyling} />,
            onClick: (props:any) => { 
                setProperty('pageItemProps', { selectedItem:null });
                deleteItem(props?.id); 
            }
        }
    };

    return (
        <Menu id={'itemOptions'} menu={menu}>
            <div className={'flex flex-col w-45'}>
                { Object.entries(entries).map(([_key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider h-[1px]'/>

                    return (
                        <MenuEntry styling='h-6' textStyling='text-xs' 
                            id={'itemOptions'}
                            text={value.name} 
                            icon={value.icon} 
                            onClick={value.onClick} 
                            props={itemOptionsMenu?.props ?? {}}
                        />
                    )
                }
                )}
            </div>    
        </Menu>
    )
};

export default ItemOptionsMenu;