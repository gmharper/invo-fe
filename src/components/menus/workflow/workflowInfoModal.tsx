import { memo } from "react";

// COMPONENTS
import { Menu } from "@/components/style";

// STATE
// import { useMenusStore } from "@/state";

const WorkflowInfoModal = memo(function WorkflowInfoModal({ menu }:{ menu:any }) {
    //const workflowInfoMenu = useMenusStore(s => s.menus.get('workflowInfo'));

    return (
        <Menu id={'workflowInfo'} menu={menu} isFloating={true}>

        </Menu>
    )
});

export default WorkflowInfoModal;