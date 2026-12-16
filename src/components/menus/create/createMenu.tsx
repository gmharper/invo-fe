import { useNavigate } from "react-router";

// COMPONENTS
import { Menu, MenuBasic } from "@/components/style";
import { Category, Polyline } from "@mui/icons-material";
import { CpuChipIcon, Squares2X2Icon } from "@heroicons/react/24/outline";

// STATE
import { useMenusStore, useUIStore, useInventoriesStore } from "@/state";
const { closeAll, openMenu, closeMenu } = useMenusStore.getState();
const { setProperty } = useUIStore.getState();
const { addInventory } = useInventoriesStore.getState();

import { useContext } from "react";
import { AppContext } from "@/App";
import { generateId } from "@/schema/generateId";

const entryStyling = 'flex flex-row w-full h-7 rounded-sm items-center cursor-pointer px-2 hovered ';
const iconStyling = 'icon flex max-w-4 w-4 h-full select-none';
const pStyling = 'text flex h-full text-xs items-center select-none';

function CreateMenu({ menu }:{ menu:any }):React.JSX.Element {
    const { loggedInUsername } = useContext(AppContext)
    const navigate = useNavigate();

    const entries = {
        'create_empty_inventory':   { name: 'New empty Inventory', icon:<Squares2X2Icon className={iconStyling} />, 
            onClick:() => { 
                if (!loggedInUsername) return

                const newId = generateId()
                const newInventory = {
                    _id: newId,
                    name: "New Inventory",
                    columns: 6,
                    slots: Array(24).fill({ item:null }),
                    author: loggedInUsername
                };

                addInventory(newId, newInventory);
                setProperty('pageInventoryProps', { selectedInventory:newId });
                navigate("/inventory");
            } 
        },

        'div1':                     { name: 'Divider' },
        'create_inventory':         { name: 'Create Inventory', icon:<Squares2X2Icon className={iconStyling} />, 
            onClick:() => { 
                openMenu('createInventory', { open:true, el:null });
            } 
        },
        'create_item':              { name: 'Create Item', icon:<Category className={iconStyling} />,
            onClick:() => {
                openMenu('createItem', { open:true, el:null });
            } 
        },
        'create_machine':           { name: 'Create Machine', icon:<CpuChipIcon className={iconStyling} />,
            onClick:() => {
                openMenu('createMachine', { open:true, el:null });
            }
        },
        'create_workflow':          { name: 'Create Workflow', icon:<Polyline className={iconStyling} />,
            onClick:() => {
                openMenu('createWorkflow', { open:true, el:null });
            }
        }
    }

    return (
        <Menu id={'create'} menu={menu}>
            <MenuBasic entries={entries} width={'w-50 '} />
        </Menu>
    )
};

export default CreateMenu;