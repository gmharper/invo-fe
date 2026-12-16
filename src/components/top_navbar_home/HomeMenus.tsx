import { memo } from "react";
import { useMenu } from "@/scripts/hooks";

import { FloatingPortal } from "@floating-ui/react";
import SolutionsModal from "./menus/solutionsModal";
import SupportModal from "./menus/supportModal";
import SignInMenu from "./menus/signInMenu";

const HomeMenus = memo(function HomeMenus() {
    const solutionsModal = useMenu('bottom-start');
    const supportModal = useMenu('bottom-start');
    const signInMenu = useMenu('bottom-end', 5);

    return (
        <>
            <FloatingPortal>
                <SolutionsModal menu={solutionsModal} />
            </FloatingPortal>

            <FloatingPortal>
                <SupportModal menu={supportModal} />
            </FloatingPortal>

            <FloatingPortal>
                <SignInMenu menu={signInMenu} />
            </FloatingPortal>
        </>
    )
});

export default HomeMenus;