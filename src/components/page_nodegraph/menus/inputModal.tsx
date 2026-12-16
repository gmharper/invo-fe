import { useEffect, useState } from "react";
import { Z } from "@/tools";

// STATE
import { useMenusStore } from "@/state";
const { closeMenu } = useMenusStore.getState();

import { pStyling } from "@/components/style/menuStyling";
import Menu from "@/components/style/menu/Menu";

function CanvasInputModal({ menu }:{
    menu:any,
}):React.JSX.Element {
    const [input, setInput] = useState<string>('');

    return (
        <Menu id={'canvasInput'} menu={menu}>
            <div>
                <input className='input ' 
                    value={input} 
                    onChange={(e:any) => { 
                        setInput(e.target.value)
                    }}
                />

                <div className='flex w-16 h-full rounded-sm bg-zinc-500 cursor-pointer'
                    onClick={() => {
                        if (!input) return closeMenu('canvasInputModal');

                        closeMenu('canvasInputModal');
                    }}
                >
                    <p className={pStyling}>Confirm</p>
                </div>
            </div>
        </Menu>
    )
};

export default CanvasInputModal;