import { memo } from "react";

import { useUIStore } from "@/state";
const { setTheme } = useUIStore.getState();

const ThemeToggler = memo(function ThemeToggler() {
    const theme = useUIStore(s => s.theme);

    return (
        <div className='panel2 flex h-8 ring-1 rounded-md items-center justify-center overflow-hidden'>
            <div className={'hovered flex w-16 h-full cursor-pointer items-center justify-center border-r-1 border-zinc-700 ' +(theme?.type==='dark' && 'accent')}
                onClick={() => setTheme({ type:'dark' })}
            >
                <p className='text text-sm select-none'>Dark</p>
            </div>

            <div className={'hovered flex w-16 h-full cursor-pointer items-center justify-center ' +(theme?.type==='light' && 'accent')}
                onClick={() => setTheme({ type:'light' })}
            >
                <p className='text text-sm select-none'>Light</p>
            </div>
        </div>
    )
});

export default ThemeToggler;