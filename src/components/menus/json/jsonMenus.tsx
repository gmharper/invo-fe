import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

// COMPONENTS
import { FloatingPortal } from "@floating-ui/react";
import SavedUrlsMenu from "./savedUrlsMenu";
import JsonOptionsMenu from "./jsonOptionsMenu";
import JsonEntryOptionsMenu from "./entryOptionsMenu";

const JsonMenus = memo(function JsonMenus() {
    const savedUrlsMenu = useMenu('bottom-start');
    const jsonOptionsMenu = useMenu('bottom-end');
    const jsonEntryOptionsMenu = useMenu('bottom-start');

    return (
        <>
            <FloatingPortal>
                <SavedUrlsMenu menu={savedUrlsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <JsonOptionsMenu menu={jsonOptionsMenu} />
            </FloatingPortal>
            
            <FloatingPortal>
                <JsonEntryOptionsMenu menu={jsonEntryOptionsMenu} />
            </FloatingPortal>
        </>
    )
});

export default JsonMenus;