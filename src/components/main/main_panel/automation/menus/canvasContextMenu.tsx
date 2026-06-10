import { memo, useEffect } from "react";
import { type menu } from "@/state/menusStore";

// COMPONENTS
import { ArrowRight, ContentPaste } from "@mui/icons-material";

// STYLING
import { bodyStyling, colStyling, entryStyling, hintStyling, pStyling } from '@/components/style/menuStyling';
import { Z } from "@/tools";
import { useMenusStore } from "@/state";

const { openMenu, closeMenu, toggleMenu } = useMenusStore.getState();

const CanvasContextMenu = memo(function CanvasContextMenu({ menu }:{
    menu:any
}):React.JSX.Element | null {
    const canvasContextMenu:menu = useMenusStore(s => s.menus['canvasContext']);

    useEffect(() => {
        if (canvasContextMenu.open) menu.openMenu(canvasContextMenu.el)
        else menu.closeMenu()
    }, [canvasContextMenu]);

    return (
        <>
            <div className={bodyStyling +'w-45 '}
                style={{ 
                    visibility: canvasContextMenu.open? 'visible' : 'hidden', 
                    zIndex: Z['canvas_menus'],
                    ...menu.floatingStyles
                }}
                ref={menu.refs.setFloating}
                {...menu.getFloatingProps()}
            >
                <div className={colStyling}>
                    { /* ADD NODE */ }
                    <div className={entryStyling}
                        onMouseEnter={(e:any) => { 
                            openMenu('addNode', e.currentTarget)
                        }}
                    >
                        <p className={pStyling}>Add node</p>
                        <div className='flex-1' />
                        <ArrowRight />
                    </div>
                    
                    { /* PASTE NODE */ }
                    <div className={entryStyling}
                        onMouseEnter={() => {
                            //closeMenus()
                        }}
                        onClick={() => {
                            // PASTE NODE
                        }}
                    >
                        <ContentPaste className='flex h-full p-1'/>
                        <p className={pStyling}>Paste node</p>
                        <div className='flex-1' />
                        <p className={hintStyling}>Ctrl+V</p>
                    </div>
                </div>
            </div>
        </>
    )
});

export default CanvasContextMenu;