import { memo } from "react";

// STATE
import { useUIStore, useMenusStore } from "@/state";
const { setProperty } = useUIStore.getState();
const { toggleMenu } = useMenusStore.getState();

import { buttonStyling } from ".";

const languageLookup:Record<string, string> = {
    "gb": "English",
    "fr": "French",
    "es": "Spanish",
    "pt": "Portuguese",
    "de": "German",
    "cn": "Chinese",
    "jp": "Japanese",
    "ru": "Russian"
};

const NavbarLanguageSelector = memo(function NavbarLanguageSelector() {
    const country = useUIStore(s => s.theme?.country);

    const iconString:string = `fi fi-${country?.toLowerCase() ?? 'gb'}`;

    return (
        <div className={buttonStyling +'justify-center'}
            onClick={(e:any) => {
                toggleMenu('languages', { el:e.currentTarget });
            }}
            onDoubleClick={(e:any) => e.preventDefault()}
            data-tooltip-id={'top_navbar_tooltip'} 
            data-tooltip-content={languageLookup[country?.toLowerCase() ?? "gb"]}
        >
            <span className={iconString} 
                style={{
                    fontSize: "12px",
                }}
            />
        </div>
    )
});

export default NavbarLanguageSelector;