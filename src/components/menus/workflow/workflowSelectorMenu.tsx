import { memo } from "react";

import Menu from "@/components/style/menu/Menu";

const WorkflowSelectorMenu = memo(function WorkflowSelectorMenu({ menu }:{ menu:any }) {
    return (
        <Menu id={'workflowSelector'} menu={menu}>

        </Menu>
    )
});

export default WorkflowSelectorMenu;