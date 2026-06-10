import { Z } from "@/tools";

import { bodyStyling } from "./style";
import { useMenusStore } from "@/state";

function NodesManagerMenu({ menu }:{ menu:any }):React.JSX.Element {
    const nodesManagerMenu = useMenusStore(s => s.menus['nodesManager']);

    return (
        <div className={bodyStyling +'w-45 '}
            ref={menu.refs.setFloating}
            style={{ 
                visibility: nodesManagerMenu.open? 'visible' : 'hidden', 
                zIndex: Z['canvas_menus'],
                ...menu.floatingStyles
            }}
            {...menu.getFloatingProps()}
        >
        </div>
    )
};

export default NodesManagerMenu;