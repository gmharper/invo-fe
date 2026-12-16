import { memo } from "react";

// COMPONENTS
import { Menu, MenuBasic } from "@/components/style";
import { ContentPaste } from "@mui/icons-material";

// STATE
import { useMenusStore } from "@/state";
const { openMenu } = useMenusStore.getState();

// STYLING


const CanvasContextMenu = memo(function CanvasContextMenu({ menu }:{
    menu:any
}):React.JSX.Element | null {
    const entries = {
        'add_node':     { id:'add_node', name:'Add node', hoverable:true, onHover:(_props:any, e:any) => { openMenu('addNode', { open:true, el:e.currentTarget, type:'add' }) } },
        'paste_node':   { id:'paste_node', name:'Paste node', icon:<ContentPaste className='flex h-full p-1'/> },
    };

    return (
        <Menu id={'canvasContext'} menu={menu} >
            <MenuBasic 
                entries={entries}
            />
        </Menu>
    )
});

export default CanvasContextMenu;