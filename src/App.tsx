// IMPORTS

import { createContext, useEffect, useState, type Dispatch, type SetStateAction, useMemo } from 'react';
import { StateProvider, ThemeProvider } from './providers';

import { Route, Routes, useLocation } from "react-router";
import getPathName from "./scripts/utility/getPathName";
import { login } from './scripts/auth/login.tsx';

// CSS
import "./App.css";
import "./index.css";
import "./styles/misc.css";
import "./styles/variables.css";
import "./styles/bg.css";
import "/node_modules/flag-icons/css/flag-icons.min.css";

// COMPONENTS
import AppRoutes from "./AppRoutes";

import { TopNavbar, Menus, SideBar, Background } from "@/components"
import TopNavbarHome from "./components/top_navbar_home/TopNavbarHome";
import { PageHome, PageRegister, PageLogin } from "./components/pages";
import GhostSlot from './components/misc/ghostSlot.tsx';

import OpenFilesBar from "./components/misc/openFilesBar";
import StatusIndicator from "./components/misc/statusIndicator";

interface AppContext {
  preloaded:boolean, status:{ state:string, msg:string }|null, setStatus:Dispatch<SetStateAction<{ state:string, msg:string }|null>>,
  isLoggedIn:boolean, setIsLoggedIn:Dispatch<SetStateAction<boolean>>,
  loggedInUsername:string|null, setLoggedInUsername:Dispatch<SetStateAction<string|null>>,
};

export const AppContext = createContext<AppContext>({} as AppContext);

// STATE
import { useUIStore, useMenusStore, useUserStore } from './state';

const { setProperty, setTheme } = useUIStore.getState();
const { openMenu, closeAll } = useMenusStore.getState();

import '@/state/actions';

// THESE NEED TO BE INVOKED IN ORDER TO WRITE TO INDEXED DB
import { 
  persistUi, persistUser, 
  persistDashboard, //persistDashboardTabs, persistDashboardPanels,
  persistInventories, persistItems, persistMachines, persistWorkflows, //persistInsights,
  persistCanvas, persistNodes, persistSockets, persistLinks,
  persistItemData, persistTables
} from "./db";
// THIS NEEDS TO BE INVOKED IN ORDER TO MAKE CALLS TO SERVER
import { startServerSync } from "./sync/serverSync";

import { hydrateStores } from "./state/hydrate/hydrateAllStores";
import { checkPreloaded, setPreloaded } from "./state/hydrate/preload";
import { firstLoadBootstrap } from "./firstLoadBootstrap";

persistUi();
persistUser();
persistDashboard();

persistInventories();
persistItems();
persistMachines();
persistWorkflows();

persistCanvas();
persistNodes();
persistSockets();
persistLinks();

persistItemData();
persistTables();


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [loggedInUsername, setLoggedInUsername] = useState<string|null>('gmharper');

  const [preloaded, setPreloadedFlag] = useState(() => { return localStorage.getItem("preloaded") === "true" });
  const [status, setStatus] = useState<{ state:string, msg:string }|null>(null);

  const theme = useUIStore(s => s.theme);
  const holdingSlot = useUIStore<{ _id:string, idx:number }|null|undefined>(s => s.holdingSlot);

  const url = useLocation();
  const destination = getPathName(url);

  // to_do
  // need to make make a check to see if the server is responding
  // if it is -> log in as normal
  // if not send an error and continue as guest
  //
  // what is we get either api (render) or mongodb errors?
  // These could both happen!
  // need to check for both
  //
  // need to have two seperate indexedDB | one for guest and one for logged-in
  // this is so that logging-in doesn't automatically wipe all the guest data

  async function hydrateApp() {
    setStatus({ state:"loading", msg:"first load"});
    const alreadyPreloaded:boolean = await checkPreloaded();
    const _id = useUserStore.getState()._id

    setStatus({ state:"loading", msg:"hydrating stores" });
    if (!alreadyPreloaded) {
        if (isLoggedIn && _id) {
          await firstLoadBootstrap(_id, status, setStatus); // This loads only the user, when a specific page is loaded then we populate the corresponding store
          localStorage.setItem("preloaded", "true");
          await setPreloaded(true);
          setPreloadedFlag(true);
        }
        else {
          await hydrateStores();
          await setPreloaded(true)
        };
        
    } else 
        if (isLoggedIn && _id) await hydrateStores();
        else await hydrateStores();
    
    setStatus(null);
  };

  useEffect(() => {
    async function run() {
      // attempt login
      await login("gmharper", "mypassword", setIsLoggedIn, setLoggedInUsername, status, setStatus);
      
      // check if login failed

      await hydrateApp();
    };

    run();
  }, [])

  // useEffect(() => {

  // }, [url]);

  // UNHANDLED GLOBAL INPUTS
  useEffect(() => {
    const onKeyPress = (e:KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          closeAll();
          break;
        case '[':
          const expanded = useUIStore.getState().sidebarPanel?.expanded;
          setProperty('sidebarPanel', { expanded:!expanded });
          //setProperty('filebarPanel', { open:!open });
      };
    };

    window.addEventListener('keydown', onKeyPress, { capture: true });

    return (() => {
      window.removeEventListener('keydown', onKeyPress);
    })
  }, []);

  // SET THEME
  useEffect(() => {
    if (!theme) return;

    if (theme.type && (theme.type==='light' || theme.type==='dark')) {
      document.documentElement.classList.remove("theme-light", "theme-dark");

      if (theme.type==='light') document.documentElement.classList.add("theme-light");
      if (theme.type==='dark') document.documentElement.classList.add("theme-dark");
    };
  }, [theme?.type])
  
  const appContext = useMemo(() => ({
    preloaded, status, setStatus,
    isLoggedIn, setIsLoggedIn, 
    loggedInUsername, setLoggedInUsername,
  }), [loggedInUsername, isLoggedIn, status, preloaded]);

  return (
    <AppContext.Provider value={appContext}>
      <ThemeProvider>
        <StateProvider>
          <div className='flex flex-col max-w-screen w-screen h-screen items-start justify-start'>
            <Background dots smoke />
            { (destination && (destination[1].length===0 || ['home', 'register', 'login'].includes(destination[1])))? 
              <TopNavbarHome /> : 
              <>
                <TopNavbar /> 
              
                <div className='relative flex flex-row min-w-full w-full min-h-10 h-10 px-2'>
                  <OpenFilesBar />
                  <StatusIndicator />
                </div>
              </>
            }

            <Routes>
              <Route path="/" element={<PageHome />} />
              <Route path="/register" element={<PageRegister />} />
              <Route path="/login" element={<PageLogin />} />
            </Routes>

            <div className='relative flex flex-row w-full max-h-[90%] h-[90%]'>
              <SideBar />
              {/* { 
                filebarOpen && destination 
                && ['dashboard', 'inventory', 'item', 'automation', 'nodegraph', 'scheduler', 'tools', 'browse', 'documentation', 'account'].includes(destination[1]) 
                && <FileBar destination={destination}/> 
              } */}
                <AppRoutes />
            </div>

            <GhostSlot />

            {/* <Backdrop /> */}
            {/* <BotNavbar /> */}

            <Menus />
          </div>
        </StateProvider>
      </ThemeProvider>
    </AppContext.Provider>
  )
}

export default App
