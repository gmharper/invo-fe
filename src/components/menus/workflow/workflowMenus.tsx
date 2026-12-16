import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

//import WorkflowSelectorMenu from "./workflowSelectorMenu";
//import WorkflowInfoModal from "./workflowInfoModal";
import WorkflowOptionsMenu from "./workflowOptionsMenu";
import { FloatingPortal } from "@floating-ui/react";


const WorkflowMenus = memo(function WorkflowMenus() {
    const workflowOptionsMenu = useMenu('bottom-start', 1);

    return (
        <>
            <FloatingPortal>
                <WorkflowOptionsMenu menu={workflowOptionsMenu} />
            </FloatingPortal>
        </>
    )
});

export default WorkflowMenus;