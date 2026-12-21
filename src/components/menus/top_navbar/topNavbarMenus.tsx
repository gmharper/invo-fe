import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

import { FloatingPortal } from "@floating-ui/react";
import EditMenu from "./editMenu";
import ViewMenu from "./viewMenu";
import GoMenu from "./goMenu";
import HelpMenu from "./helpMenu";

import MainMenu from "./mainMenu";
import SearchModal from "./searchModal";
import SettingsModal from "./settingsModal";
import LanguagesModal from "./languagesModal";
import CalendarModal from "./calendarModal";
import NotificationsModal from "./notificationsModal";
import OptionsMenu from "./optionsMenu";

const TopNavbarMenus = memo(function TopNavbarMenus() {
    const editMenu = useMenu('bottom-start', 5);
    const viewMenu = useMenu('bottom-start', 5);
    const goMenu = useMenu('bottom-start', 5);
    const helpMenu = useMenu('bottom-start', 5);

    const mainMenu = useMenu('bottom-start', 5);
    const searchModal = useMenu('bottom-start', 5);
    const settingsModal = useMenu('bottom-start', 5);
    const languagesModal = useMenu('bottom-start', 5);
    const calendarModal = useMenu('bottom-start', 5);
    const notificationsModal = useMenu('bottom-start', 5);
    const optionsMenu = useMenu('bottom-end', 5);

    return (
        <>
            <FloatingPortal>
                <EditMenu menu={editMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ViewMenu menu={viewMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <GoMenu menu={goMenu} />
            </FloatingPortal>
            
            <FloatingPortal>
                <HelpMenu menu={helpMenu} />
            </FloatingPortal>


            <FloatingPortal>
                <MainMenu menu={mainMenu} />
            </FloatingPortal>
            
            <FloatingPortal>
                <SearchModal menu={searchModal} />
            </FloatingPortal>

            <FloatingPortal>
                <SettingsModal menu={settingsModal} />
            </FloatingPortal>

            <FloatingPortal>
                <LanguagesModal menu={languagesModal} />
            </FloatingPortal>

            <FloatingPortal>
                <CalendarModal menu={calendarModal} />
            </FloatingPortal>

            <FloatingPortal>
                <NotificationsModal menu={notificationsModal} />
            </FloatingPortal>

            <FloatingPortal>
                <OptionsMenu menu={optionsMenu} />
            </FloatingPortal>
        </>
    )
});

export default TopNavbarMenus;