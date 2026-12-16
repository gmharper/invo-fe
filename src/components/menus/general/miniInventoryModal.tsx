import { memo } from "react";

// COMPONENTS
import { Menu } from "@/components/style";
//import MiniInventory from "../../misc/miniInventory";

// STATE
//import { useMenusStore } from "@/state";

const MiniInventoryModal = memo(function MiniInventoryModal({ menu }:{ menu:any }) {
    //const miniInventoryMenu = useMenusStore(s => s.menus.get('miniInventory'));

    return (
        <Menu id={'miniInventory'} menu={menu} hoverable={true}>
            {/* <MiniInventory inventoryId={miniInventoryMenu?.id} /> */}
        </Menu>
    )
});

export default MiniInventoryModal;