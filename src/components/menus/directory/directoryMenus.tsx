import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

import { FloatingPortal } from "@floating-ui/react";
import CustomViewsModal from "./customViewsModal";
import DirectoryViewSelectorMenu from "./directoryViewSelectorMenu";
import DirectoryViewsModal from "./directoryViewsModal";
import DirectoryFiltersMenu from "./directoryFiltersMenu";
import DirectoryCreateMenu from "./directoryCreateMenu";
import DirectoryOptionsMenu from "./directoryOptionsMenu";

const DirectoryMenus = memo(function DirectoryMenus() {
    const customViewsModal = useMenu('bottom');
    const directoryViewSelectorMenu = useMenu('bottom-start')
    const directoryViewsModal = useMenu('bottom');
    const directoryFiltersMenu = useMenu('bottom-start', 5);
    const directoryCreateMenu = useMenu('bottom-start', 5);
    const directoryOptionsMenu = useMenu('bottom-end', 5);

    return (
        <>
            <FloatingPortal>
                <CustomViewsModal menu={customViewsModal} />
            </FloatingPortal>

            <FloatingPortal>
                <DirectoryViewSelectorMenu menu={directoryViewSelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DirectoryViewsModal menu={directoryViewsModal} />
            </FloatingPortal>

            <FloatingPortal>
                <DirectoryFiltersMenu menu={directoryFiltersMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DirectoryCreateMenu menu={directoryCreateMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <DirectoryOptionsMenu menu={directoryOptionsMenu} />
            </FloatingPortal>
        </>
    )
});

export default DirectoryMenus