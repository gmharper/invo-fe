import { memo } from "react";

import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const themeTypeLookup:any = {
    'light': 'dark',
    'dark': 'light'
};

import { buttonStyling } from ".";

const NavbarThemeToggler = memo(function NavbarThemeToggler() {
    const theme = useUIStore(s => s.theme);

    return (
        <div className={buttonStyling +'items-center justify-center'}
            onClick={() => {
                if (!theme || !theme.hasOwnProperty("type") ||  !theme.type) { 
                    setProperty('theme', { ...theme, type:'light' });
                    return;
                }
                if (!['light', 'dark'].includes(theme?.type)) {
                    setProperty('theme', { ...theme, type:'light' });
                    return;
                };

                setProperty('theme', { ...theme, type:themeTypeLookup[theme.type]})
            }}
            data-tooltip-id={'top_navbar_tooltip'} data-tooltip-content={
                theme?.type==='light' ? "Switch to dark mode" : "Switch to light mode"
            }
        >
        {
            theme?.type==='dark'? <MoonIcon className='icon flex max-w-5 max-h-5' />
            : <SunIcon className='icon flex max-w-5 max-h-5' />
        }
        </div>
    )
});

export default NavbarThemeToggler;