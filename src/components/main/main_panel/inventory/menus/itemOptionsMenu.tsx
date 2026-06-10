import { useEffect } from "react";
import { useMenusStore } from "@/state";
import { Z } from "@/tools";

// COMPONENTS
import { ContentCopy, ContentPaste } from "@mui/icons-material";

import { bodyStyling, colStyling, entryStyling, pStyling } from "@/components/style/menuStyling";

const { closeMenu } = useMenusStore.getState();

function ItemOptionsMenu({ menu }:{ menu:any }):React.JSX.Element {
    const { open, el } = useMenusStore(s => s.menus['itemOptions']);

    useEffect(() => {
        if (open && el) { 
            menu.openMenu(el) 
        }
        else menu.closeMenu()
    }, [open]);

    return (
        <div className={bodyStyling +'w-40'}
            style={{
                visibility: open? 'visible' : 'hidden',
                zIndex: Z['menus'],
                ...menu.floatingStyles
            }}
            ref={menu.refs.setFloating}
            {...menu.getFloatingProps()}
        >
            <div className={colStyling}>
                <div className={entryStyling}
                    onClick={() => { 
                        closeMenu('itemOptions');
                    }}
                >
                    <p className={pStyling}>Send to Inventory</p>
                    <div className='flex-1' />
                    <p className={pStyling}>{ '>' } </p>
                </div>
                
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('itemOptions');
                    }}
                >
                    <p className={pStyling}>Copy to Inventory</p>
                    <div className='flex-1' />
                    <p className={pStyling}>{ '>' } </p>
                </div>

                <div className='divider'/>

                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('itemOptions');
                    }}
                >
                    <p className={pStyling}>Convert to JSON</p>
                </div>  

                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('itemOptions');
                    }}
                >
                    <p className={pStyling}>Set custom props</p>
                </div>  

                <div className='divider' />
                
                <div className={entryStyling}
                    onClick={() => {
                        closeMenu('itemOptions');
                    }}
                >
                    <ContentCopy className='w-6 h-6 p-1'/>
                    <p className={pStyling}>Copy slot contents</p>
                </div>  
                
                <div className={entryStyling}
                    onClick={() => { 
                        closeMenu('itemOptions');
                    }}
                >
                    <ContentPaste className='w-6 h-6 p-1' />
                    <p className={pStyling}>Paste slot contents</p>
                </div>
                
                <div className='divider' />

                <div className={entryStyling}
                    onClick={() => { 
                        closeMenu('itemOptions');
                    }}
                >
                    <p className={pStyling}>Delete slot contents</p>
                </div>
                
                <div className={entryStyling}
                    onClick={() => { 
                        closeMenu('itemOptions');
                    }}
                >
                    <p className={pStyling}>Remove slot</p>
                </div>            
            </div>
        </div>    
    )
}

export default ItemOptionsMenu