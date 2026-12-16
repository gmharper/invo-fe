import { memo, useContext } from "react";

// SCRIPTS
import createEmptyItem from "@/scripts/create/createEmptyItem";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";
import { ArrowRight, ContentCopy, ContentPaste } from "@mui/icons-material";
import { XMarkIcon } from "@heroicons/react/24/outline";

// STATE
import { AppContext } from "@/App";

import { useInventoriesStore, useMenusStore } from "@/state";
const { addSlots, clearSlot, deleteSlot } = useInventoriesStore.getState();

const iconStyling = 'icon flex max-w-4 max-h-4';

const SlotOptionsMenu = memo(function SlotOptionsMenu({ menu }:{ menu:any }) {
    const { loggedInUsername } = useContext(AppContext);

    const slotOptionsMenu = useMenusStore(s => s.menus.get('slotOptions'));
    // props:
    // id: inventory _id
    // idx: slot idx

    const addSlot = (position:string) => {
        if (!slotOptionsMenu || !slotOptionsMenu.props || !slotOptionsMenu.props.hasOwnProperty('id') || !slotOptionsMenu.props.hasOwnProperty('idx')) return;

        const { id, idx } = slotOptionsMenu.props;
        if (!id || idx===undefined || isNaN(idx)) return;

        if (position==='left') {
            const emptySlot = {
                id:`${id}_${idx}`,
                idx:idx,
                tag:null,
                item:null
            };

            addSlots(id, [emptySlot], idx);
        } else if (position==='right') {
            const emptySlot = {
                id:`${id}_${idx +1}`,
                idx:idx+1,
                tag:null,
                item:null
            };

            addSlots(id, [emptySlot], idx +1);
        };
    };

    const entries = {
        'add_slot_left':        { name:'Add slot left', onClick:(_props:any) => { addSlot('left') } },
        'add_slot_right':       { name:'Add slot right', onClick:(_props:any) => { addSlot('right') } },

        'div1':                 { name:'Divider' },

        'send_to_inventory':    { name:'Send to inventory', icon2:<ArrowRight className={iconStyling} />,
            onClick:(_props:any) => {
                if (!slotOptionsMenu || !slotOptionsMenu.props || !slotOptionsMenu.props.hasOwnProperty('id') || !slotOptionsMenu.props.hasOwnProperty('idx')) return;

                //const { id, idx } = slotOptionsMenu.props;
            }
        },
        'create_empty_item':        { name:'Create empty item', icon:null,
            onClick:() => {
                if (!slotOptionsMenu || !slotOptionsMenu.props || !slotOptionsMenu.props.hasOwnProperty('id') || !slotOptionsMenu.props.hasOwnProperty('idx')) return;
                const props = slotOptionsMenu.props;
                if (!props) return;

                createEmptyItem(props.id, props.idx, loggedInUsername);
            }
        },
        'add_item':                 { name:'Add item', icon:null,
            onClick:(_props:any) => {

            }
        },

        'copy_contents':        { name:'Copy contents', icon:<ContentCopy className={iconStyling} /> },
        'paste_contents':       { name:'Paste contents', icon:<ContentPaste className={iconStyling} /> },

        'div2':                 { name:'Divider' },

        'clear_slot':           { name:'Clear slot', icon:<XMarkIcon className={iconStyling} />,
            onClick:(_props:any) => {
                if (!slotOptionsMenu || !slotOptionsMenu.props || !slotOptionsMenu.props.hasOwnProperty('id') || !slotOptionsMenu.props.hasOwnProperty('idx')) return;

                const { id, idx } = slotOptionsMenu.props;
                if (!id || idx===undefined || isNaN(idx)) return;

                clearSlot(id, idx);
            } 
        },
        'delete_slot':          { name:'Delete slot', icon:<XMarkIcon className={iconStyling} />,
            onClick:(_props:any) => {
                if (!slotOptionsMenu || !slotOptionsMenu.props || !slotOptionsMenu.props.hasOwnProperty('id') || !slotOptionsMenu.props.hasOwnProperty('idx')) return;

                const { id, idx } = slotOptionsMenu.props;
                if (!id || idx===undefined || isNaN(idx)) return;

                deleteSlot(id, idx);
            } 
        }
    };

    return (
        <Menu id={'slotOptions'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider flex w-full h-[1px]' />

                    return <MenuEntry 
                        id={key}
                        text={value.name} 
                        icon={value.icon} 
                        icon2={value.icon2} 
                        onClick={value.onClick}
                    />
                })
            }
            </div>
        </Menu>
    )
});

export default SlotOptionsMenu;