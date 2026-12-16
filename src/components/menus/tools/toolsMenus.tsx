import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

// COMPONENTS
import { FloatingPortal } from "@floating-ui/react";
import SavedUrlContextMenu from "./savedUrlContextMenu";

const ToolsMenus = memo(function ToolsMenus() {
    const savedUrlContextMenu = useMenu('bottom-start', 5);

    return (
        <>
            <FloatingPortal>
                <SavedUrlContextMenu menu={savedUrlContextMenu} />
            </FloatingPortal>
        </>
    )
});

export default ToolsMenus;