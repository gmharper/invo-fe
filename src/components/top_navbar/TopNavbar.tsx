import { Z } from "@/tools";

// COMPONENTS
import {
  NavbarHomeButton,
  NavbarRefreshButton,
  NavbarSearch,
  NavbarSettingsButton,
  NavbarCalendarButton,
  NavbarNotificationsButton,
  NavbarThemeToggler,
  NavbarProfileButton
} from "../style/navbar/";

import { Tooltip } from "react-tooltip";

// STATE
import { useMenusStore } from "@/state";
import { FloatingPortal } from "@floating-ui/react";
const { toggleMenu } = useMenusStore.getState();

function TopNavbar ({ }:{

}):React.JSX.Element {
    return (
      <div className='relative flex w-screen p-2 px-16'>
        <div className='relative bar flex flex-row w-screen space-x-2 items-center items-center justify-center ring-2 rounded-full p-1 px-2'>
            {/* <OpenSidebarButton /> */}

            <div className='flex flex-row w-2/7 h-full items-center space-x-2'>
              <NavbarHomeButton />

              <div className='flex flex-row h-6 rounded-sm space-x-1 px-1 py-[2px]'>
                <div className='menu_button flex justify-center items-center rounded-sm cursor-pointer hovered px-2'
                  onClick={(e:any) => toggleMenu('topNavbarEdit', { el:e.currentTarget })}
                >
                  <p className='text text-sm select-none'>Edit</p>
                </div>

                <div className='menu_button flex justify-center items-center rounded-sm cursor-pointer hovered px-2'
                  onClick={(e:any) => toggleMenu('topNavbarView', { el:e.currentTarget })}
                >
                  <p className='text text-sm select-none'>View</p>
                </div>

                <div className='menu_button flex justify-center items-center rounded-sm cursor-pointer hovered px-2'
                  onClick={(e:any) => toggleMenu('topNavbarGo', { el:e.currentTarget })}
                >
                  <p className='text text-sm select-none'>Go</p>
                </div>

                <div className='menu_button flex justify-center items-center rounded-sm cursor-pointer hovered px-2'
                  onClick={(e:any) => toggleMenu('topNavbarHelp', { el:e.currentTarget })}
                >
                  <p className='text text-sm select-none'>Help</p>
                </div>

              </div>

              <div className='flex-1' />

              <NavbarRefreshButton />
            </div>

            <NavbarSearch />

            <div className='flex flex-row w-2/7 h-full items-center justify-end space-x-1'>
              <NavbarSettingsButton />
              <NavbarCalendarButton />
              <NavbarNotificationsButton />
              <NavbarThemeToggler />
              <NavbarProfileButton type={""} />
            </div>
            
            <FloatingPortal>
              <Tooltip style={{
                zIndex: Z['tooltips']
              }}
                id={'top_navbar_tooltip'}
              />
            </FloatingPortal>
        </div>
      </div>
    )
};

export default TopNavbar;