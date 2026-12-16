import { memo } from "react";

import { useMenu } from "@/scripts/hooks";

import { FloatingPortal } from "@floating-ui/react";

import ColumnContextMenu from "./columnContextMenu";
import RowContextMenu from "./rowContextMenu";
import CellContextMenu from "./cellContextMenu";
import CellCommentModal from "./cellCommentModal";

const TableMenus = memo(function TableMenus() {
    const columnContextMenu = useMenu('bottom-start', 0);
    const rowContextMenu = useMenu('bottom-start', 0);
    const cellContextMenu = useMenu('bottom-start', 0);
    const cellCommentModal = useMenu('top-start', 0);

    return (
        <>
            <FloatingPortal>
                <ColumnContextMenu menu={columnContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <RowContextMenu menu={rowContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <CellContextMenu menu={cellContextMenu} />
            </FloatingPortal>

            <FloatingPortal>
                <CellCommentModal menu={cellCommentModal} />
            </FloatingPortal>
        </>
    )
});

export default TableMenus;