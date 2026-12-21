import { memo, useContext } from "react";

import { generateId } from "@/schema/generateId";

// COMPONENTS
import { Menu, MenuBasic } from "@/components/style";
import { PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

// STATE
import { useCanvasStore, useMenusStore, useWorkflowsStore } from "@/state";
import { AppContext } from "@/App";
const { setProperty } = useCanvasStore.getState();
const { addWorkflow, deleteWorkflow } = useWorkflowsStore.getState();

const iconStyling = 'icon flex max-w-4 w-4 h-full items-center justify-center select-none'

const WorkflowOptionsMenu = memo(function WorkflowOptionsMenu({ menu }:{ menu:any }) {
    const { loggedInUsername } = useContext(AppContext);

    const workflowOptionsMenu = useMenusStore(s => {
        if (!s.menus || !s.menus.has('workflowOptions')) return null;
        const menu = s.menus.get('workflowOptions')

        if (!menu) return null;
        return menu;
    });

    const props = workflowOptionsMenu?.props;

    const entries = {
        'add_workflow':     { id:'add_workflow', name:'Add workflow', icon:<PlusIcon className={iconStyling} />,
            onClick:() => {
                if (!props || !props.hasOwnProperty("id") || !props.id) return;

                const _id:string = generateId();
                const newWorkflow = {
                    _id,
                    name: "New workflow",
                    nodes: new Set([]),
                    pan: { x:0, y:0 },
                    zoom: 1.0,
                    author: loggedInUsername ?? "guest"
                };

                addWorkflow(_id, newWorkflow);
                setProperty('selectedWorkflow', _id);
            }
        },
        'rename_workflow':  { id:'rename_workflow', name:'Rename', icon:null,
            onClick:() => {}
        },

        'div1':             { name:'Divider'},
        'delete_workflow':  { id:'delete_workflow', name:'Delete workflow', icon:<XMarkIcon className={iconStyling} />,
            onClick:() => {
                if (!props || !props.hasOwnProperty("id") || !props.id) return;
                deleteWorkflow(props.id);
                setProperty('selectedWorkflow', null);
            }
        }
    };
    
    return (
        <Menu id={'workflowOptions'} menu={menu}>
            <MenuBasic entries={entries} />
        </Menu>
    )
});

export default WorkflowOptionsMenu;