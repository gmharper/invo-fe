import { memo } from "react";

import { Menu } from "@/components/style"

const CellCommentModal = memo(function CellCommentModal({ menu }:{ menu:any }) {
    return (
        <Menu id={'cellComment'} menu={menu}>

        </Menu>
    )
});

export default CellCommentModal;