import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

// COMPONENTS
import { FloatingPortal } from "@floating-ui/react";

import QuickStartModal from "./quickStartModal";

import ConfirmModal from "./confirmModal";
import RenameModal from "./renameModal";

import OpenFilesMenu from "./openFilesMenu";
import OpenFileContextMenu from "./openFileContextMenu";

import MiniInventoryModal from "./miniInventoryModal";
import ProfileCardOptionsMenu from "../profileCardOptionsMenu";

import PrimitiveTypesMenu from "./primitiveTypesMenu";
import CountriesMenu from "./countriesMenu";
import MonthSelectorMenu from "./monthSelectorMenu";
import ColorPickerModal from "./colorPickerModal";
import TagsMenu from "./tagsMenu";

import FontSelectorMenu from "./fontSelectorMenu";
import SizeSelectorMenu from "./sizeSelectorMenu";

import CollaboratorsMenu from "./collaboratorsMenu";
import PermissionsMenu from "./permissionsMenu";
import ProgressesMenu from "./progressesMenu";
import PrioritiesMenu from "./prioritiesMenu";

import CustomViewsModal from "./customViewsModal";

const GeneralMenus = memo(function GeneralMenus() {
    const quickStartModal = useMenu('bottom');
    const confirmModal = useMenu('bottom');
    const renameModal = useMenu('bottom');

    const openFilesMenu = useMenu('bottom-start', 5);
    const openFileContextMenu = useMenu('bottom-start', 5);

    const miniInventoryModal = useMenu('bottom');
    const profileCardOptionsMenu = useMenu('bottom-start');

    const primitiveTypesMenu = useMenu('bottom-start');
    const countriesMenu = useMenu('bottom-start');
    const monthSelectorMenu = useMenu('bottom-start');
    const colorPickerModal = useMenu('bottom');
    const tagsMenu = useMenu('bottom-start');

    const fontSelectorMenu = useMenu('bottom-start');
    const sizeSelectorMenu = useMenu('bottom-start');

    const collaboratorsMenu = useMenu('bottom-start');
    const permissionsMenu = useMenu('bottom-start');
    const progressesMenu = useMenu('bottom-start');
    const prioritiesMenu = useMenu('bottom-start');

    const customViewsModal = useMenu('bottom');

    return (
        <>
            {/* FLOATING MODALS */}
            <FloatingPortal>
                <QuickStartModal menu={quickStartModal} />
            </FloatingPortal>

            <FloatingPortal>
                <ConfirmModal menu={confirmModal} />
            </FloatingPortal>

            <FloatingPortal>
                <RenameModal menu={renameModal} />
            </FloatingPortal>

            {/* OPEN FILES */}
            <FloatingPortal>
                <OpenFilesMenu menu={openFilesMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <OpenFileContextMenu menu={openFileContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <MiniInventoryModal menu={miniInventoryModal} />
            </FloatingPortal>

            <FloatingPortal>
                <ProfileCardOptionsMenu menu={profileCardOptionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <PrimitiveTypesMenu menu={primitiveTypesMenu} />
            </FloatingPortal>

            {/* COLOR, COUNTRIES, MONTHS, FONTS, SIZES, TAGS */}
            <FloatingPortal>
                <CountriesMenu menu={countriesMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <MonthSelectorMenu menu={monthSelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ColorPickerModal menu={colorPickerModal} />
            </FloatingPortal>

            <FloatingPortal>
                <TagsMenu menu={tagsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <FontSelectorMenu menu={fontSelectorMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <SizeSelectorMenu menu={sizeSelectorMenu} />
            </FloatingPortal>

            {/* FILE PROPERTIES */}
            <FloatingPortal>
                <CollaboratorsMenu menu={collaboratorsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <PermissionsMenu menu={permissionsMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <ProgressesMenu menu={progressesMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <PrioritiesMenu menu={prioritiesMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <CustomViewsModal menu={customViewsModal} />
            </FloatingPortal>
        </>
    )
});

export default GeneralMenus;