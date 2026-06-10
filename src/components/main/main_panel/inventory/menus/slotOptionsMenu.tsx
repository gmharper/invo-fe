import { useEffect } from 'react';
import { useMenusStore } from '@/state';
import { Z } from '@/tools';

// COMPONENTS
import { ContentCopy, ContentPaste } from "@mui/icons-material"

import { bodyStyling, colStyling, rowStyling, entryStyling, pStyling } from '@/components/style/menuStyling';

const { closeMenu } = useMenusStore.getState();

function SlotOptionsMenu({ menu }:{ menu:any }):React.JSX.Element {
    const { el, open, isEmpty } = useMenusStore(s => s.menus['slotOptions']);

    useEffect(() => {
        if (open && el) menu.openMenu(el);
        else menu.closeMenu();
    }, [open]);
    
    return (
        <div className={bodyStyling +'w-40'} 
            style={{ 
                visibility: open? 'visible' : 'hidden',
                zIndex: Z['menus'],
                ...menu.floatingStyles
            }}
            ref={menu.refs.setFloating}
            { ...menu.getFloatingProps() }
        >
            <div className={colStyling}>
            { isEmpty ?
                <div className={entryStyling} 
                    onClick={() => {
                        closeMenu('slotOptions')
                    }}
                >
                </div>
                :
                <>
                    { /* SEND TO INVENTORY */ }
                    <div className={entryStyling}
                        onClick={() => { 
                            closeMenu('slotOptions')
                        }} 
                    >
                        <p className={pStyling}>Send to Inventory</p>
                        <div className='flex-1' />
                        <p className={pStyling}>{ '>' } </p>
                    </div>
                    
                    { /* COPY TO INVENTORY */ }
                    <div className={entryStyling}
                        onClick={() => { 
                            closeMenu('slotOptions')
                        }} 
                    >
                        <p className={pStyling}>Copy to Inventory</p>
                        <div className='flex-1' />
                        <p className={pStyling}>{ '>' } </p>
                    </div>

                    <div className='divider h-[1px] my-1' />
                    
                    { /* CONVERT TO JSON */ }
                    <div className={entryStyling}
                        onClick={() => { 
                            closeMenu('slotOptions')
                        }}
                    >
                        <p className={pStyling}>Convert to JSON</p>
                    </div>  

                    { /* SET PROGRESS */ }
                    <div className={entryStyling}
                        onClick={() => { 
                            closeMenu('slotOptions')
                        }} 
                    >
                        <p className={pStyling}>Mark as Completed</p>
                    </div>

                    <div className='divider h-[1px] my-1' />
                    
                    { /* COPY CONTENTS */ }
                    <div className={entryStyling}
                        onClick={() => { 
                            closeMenu('slotOptions')
                        }} 
                    >
                        <ContentCopy className='w-6 h-6 p-1'/>
                        <p className={pStyling}>Copy slot contents</p>
                    </div>  
                    
                    { /* PASTE CONTENTS */ }
                    <div className={entryStyling}
                        onClick={() => { 
                            closeMenu('slotOptions')
                        }} 
                    >
                        <ContentPaste className='w-6 h-6 p-1' />
                        <p className={pStyling}>Paste slot contents</p>
                    </div>
                    
                    <div className='divider h-[1px] my-1' />

                    { /* DELETE SLOT CONTENT */ }
                    <div className={entryStyling}
                        onClick={() => { 
                            //removeSlotContents(idx)
                            closeMenu('slotOptions')
                        }}
                    >
                        <p className={pStyling}>Delete slot contents</p>
                    </div>
                </>
            }
                { /* REMOVE SLOT */ }
                <div className={entryStyling}
                    onClick={() => { 
                        //removeSlot(idx)
                        closeMenu('slotOptions')
                    }}
                >
                    <p className={pStyling}>Remove slot</p>
                </div>            
            </div>
        </div>        
    )
};

export default SlotOptionsMenu;