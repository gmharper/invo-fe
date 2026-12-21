import { memo, useContext } from "react";
import { AppContext } from "@/App";

// COMPONENTS
import HomeMenus from "./HomeMenus";

import { 
    NavbarHomeButton,
    NavbarDocsButton, 
    NavbarGithubButton,
    NavbarSettingsButton,
    NavbarLanguageSelector, 
    NavbarThemeToggler, 
    NavbarProfileButton 
} from "../style/navbar";

// STATE

const TopNavbarHome = memo(function TopNavbarHome() {
    const { isLoggedIn } = useContext(AppContext);

    return (
        <div className='flex w-screen justify-center'
            style={{ backgroundColor:"transparent" }}
        >
            <div className='relative flex xl:w-250 w-200 p-2'>
                <div className='relative bar flex flex-row w-full space-x-2 items-center items-center justify-center ring-2 rounded-full px-2 py-1 pl-4'>
                    <NavbarHomeButton />

                    <div className='flex-1' />

                    <NavbarDocsButton />
                    
                    <NavbarGithubButton />
                    <NavbarSettingsButton />
                    <NavbarLanguageSelector />
                    <NavbarThemeToggler />

                    {
                        isLoggedIn ? <NavbarProfileButton type={"home"} />
                        : <></>
                    }
                    
                    <HomeMenus />
                </div>
            </div>
        </div>
    )
});

export default TopNavbarHome;