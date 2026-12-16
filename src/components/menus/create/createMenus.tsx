import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

import { FloatingPortal } from "@floating-ui/react";
import CreateMenu from "./createMenu";
import CreateInventoryModal from "./createInventory";
import CreateItemModal from "./createItem";
import CreateMachineModal from "./createMachine";
import CreateWorkflowModal from "./createWorkflow";

const CreateMenus = memo(function CreateMenus() {
    const createMenu = useMenu('bottom-start', 5);
    const createInventoryModal = useMenu();
    const createItemModal = useMenu();
    const createMachineModal = useMenu();
    const createWorkflowModal = useMenu();

    return (
        <>
            <FloatingPortal>
                <CreateMenu menu={createMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <CreateInventoryModal menu={createInventoryModal} />
            </FloatingPortal>

            <FloatingPortal>
                <CreateItemModal menu={createItemModal} />
            </FloatingPortal>

            <FloatingPortal>
                <CreateMachineModal menu={createMachineModal} />
            </FloatingPortal>

            <FloatingPortal>
                <CreateWorkflowModal menu={createWorkflowModal} />
            </FloatingPortal>
        </>
    )
});

export default CreateMenus;