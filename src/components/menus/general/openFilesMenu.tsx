import { memo } from "react";
import { useNavigate } from "react-router";

import { getIconComponent } from "@/types/directoryTypes";

// COMPONENTS
import { Menu, MenuEntry } from "@/components/style";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const OpenFilesMenu = memo(function OpenFilesMenu({ menu }:{ menu:any }) {
    const navigate = useNavigate();

    const openFiles = useUIStore(s => s.openFiles);

    const onFileSelect = (_id:string, type:string) => {
        switch (type) {
            case "inventory":
                setProperty("pageInventoryProps", { selectedInventory:_id });
                navigate("/inventory")
                break;
            case "item":
                setProperty("pageItemProps", { selectedItem:_id });
                navigate("/item")
                break;
            case "machine":
                setProperty("pageAutomationProps", { selectedMachine:_id });
                navigate("/machine")
                break;
            case "workflow":
                setProperty("pageNodegraphProps", { selectedWorkflow:_id });
                navigate("/nodegraph")
                break;
        }
    }

    return (
        <Menu id={'openFiles'} menu={menu}>
            <div className='flex flex-col w-50'>
            {
                openFiles && 
                [...openFiles].map(([_id, openFile]) =>
                    <MenuEntry 
                        text={openFile.name}
                        icon={getIconComponent(openFile.type, 'max-w-4 max-h-4 w-4 h-4 ')}
                        onClick={() => {
                            onFileSelect(_id, openFile.type);
                        }}
                    />
                )
            }
            </div>
        </Menu>
    )
});

export default OpenFilesMenu;