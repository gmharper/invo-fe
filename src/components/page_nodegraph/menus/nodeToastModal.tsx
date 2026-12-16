import { memo, useState } from "react";

import { BlockToast } from "@/components/style/toast";

const NodeToastModal = memo(function NodeToastModal() {
    const [open, setOpen] = useState<boolean>(false);

    return (
        <BlockToast open={open} onClose={() => { setOpen(false) }}>

        </BlockToast>
    )
});

export default NodeToastModal;