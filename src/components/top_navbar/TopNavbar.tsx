import { Z } from "@/tools";

// COMPONENTS
import { 
  SearchBar,
  DocumentationButton,
  OptionsButton,
  HomeButton,
  CreateButton,
  OpenSidebarButton,
  CalendarButton,
  navbarButton,
} from ".";

import { Refresh } from "@mui/icons-material";
import { BellIcon } from "@heroicons/react/24/solid";
import { Tooltip } from "react-tooltip";

// STATE
import { resetAll, useMenusStore } from "@/state";
import { FloatingPortal } from "@floating-ui/react";
const { toggleMenu } = useMenusStore.getState();

function TopNavbar ({ }:{

}):React.JSX.Element {
    return (
      <div className='relative flex flex-row w-screen h-10 px-2 space-x-2 items-center'>
          {/* <OpenSidebarButton /> */}

          <div className='flex flex-row w-2/7 h-full items-center space-x-2'>
            <HomeButton />
            <CreateButton />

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
            <div className='flex w-8 h-8 bg-white rounded-sm ring-1 ring-zinc-400 cursor-pointer'
              onClick={() => {
                resetAll()
              }}
            >
              <Refresh className='flex w-full min-h-full text-black items-center' />
            </div>
          </div>

          <div className='flex flex-row w-3/7 h-full items-center'>
            <SearchBar />
          </div>

          <div className='flex flex-row w-2/7 h-full items-center justify-end space-x-1'>
            <CalendarButton />
          
            <div className={navbarButton}
              onClick={(e:any) => {
                toggleMenu('notifications', { open:true, el:e.currentTarget });
              }}
            >
              <BellIcon className='text icon flex h-full w-full' />
            </div>
            
            <OptionsButton />
          </div>
          
          <FloatingPortal>
            <Tooltip style={{
              zIndex: Z['tooltips']
            }}
              id={'top_navbar_tooltip'}
            />
          </FloatingPortal>
      </div>
    )
};

export default TopNavbar;