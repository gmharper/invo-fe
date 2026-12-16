import { memo, useContext } from "react";
import { AppContext } from "@/App";

// COMPONENTS
import { UserCircleIcon } from "@heroicons/react/24/outline";
import HomeMenus from "./HomeMenus";
import HomeButton from "../top_navbar/HomeButton";
import ThemeToggler from "./ThemeToggler";
import { ArrowDropDown } from "@mui/icons-material";

// STATE
import { useMenusStore, useUserStore } from "@/state";
const { toggleMenu } = useMenusStore.getState();

const TopNavbarHome = memo(function TopNavbarHome() {
    const { isLoggedIn, loggedInUsername } = useContext(AppContext);

    const Dropdown = ({ text="", handleClick }:{ text?:string, handleClick?:(e:any)=>void }) => {
        return (
            <div className='menu_button flex flex-row w-24 h-full items-center justify-center cursor-pointer'
                onClick={(e:any) => { if (handleClick) handleClick(e) }}
            >
                <p className='text text-md font-bold select-none'>{ text }</p>
                <ArrowDropDown className='icon'/>
            </div>
        )
    };

    const Name = () => {
        const username = useUserStore(s => s.username);

        return <p>{ isLoggedIn ? username ?? "user" : "guest" }</p>
    }

    return (
        <div className='relative bar flex flex-row w-screen h-16 px-8 space-x-4 items-center items-center justify-center border-b-1 border-zinc-900'>
            <HomeButton />

            <div className='flex flex-row w-180 h-full justify-center space-x-4'>
                <Dropdown text={"Solutions"} handleClick={(e:any) => { toggleMenu('solutions', { el:e.currentTarget }); }} />
                <Dropdown text={"Support"} handleClick={(e:any) => { toggleMenu('support', { el:e.currentTarget }); }} />
            </div>
            <p className='text text-lg'>docs</p>

            <ThemeToggler />

            {/* <div className='accent flex w-32 h-full ring-1 rounded-md items-center justify-center cursor-pointer'>
                <p className='text text-lg select-none'>Sign in</p>
            </div> */}

            <HomeMenus />
            
            <div className='flex h-8 items-center justify-center cursor-pointer'
                onClick={(e:any) => { toggleMenu('signIn', { el:e.currentTarget }); }}
            >
                <UserCircleIcon className='flex h-full icon select-none'/>

                <Name />
            </div>
        </div>
    )
});

export default TopNavbarHome;