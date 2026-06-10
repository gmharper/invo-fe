// IMPORTS
import "./App.css";
import "./index.css";
import { createContext, useEffect, useState, type Dispatch, type SetStateAction, useMemo } from 'react';

import { StateProvider, ThemeProvider } from './providers';
import { 
  useDomStore, 
  useUIStore, 
  useUserStore, 
  useMenusStore, 
  useInventoriesStore,
  useItemsStore,
  useWorkflowsStore,
  useNodesStore,
  useLinksStore,
} from './state';

// COMPONENTS
import Backdrop from './components/backdrop';
import { TopNavbar, BotNavbar } from './components';
import { Main } from './components/pages/index';
import { Refresh } from "@mui/icons-material";

interface AppContext {
  isLoggedIn:boolean, setIsLoggedIn:Dispatch<SetStateAction<boolean>>,
  loggedInUsername:string|null, setLoggedInUsername:Dispatch<SetStateAction<string|null>>,
};

export const AppContext = createContext<AppContext>({} as AppContext);


// STATE
import '@/state/actions';

// THESE NEED TO BE INVOKED IN ORDER TO WRITE TO INDEXED DB & MAKE CALLS TO SERVER EVERY 5s
import { persistInventories, persistItems, persistCanvas, persistWorkflows, persistNodes, persistSockets, persistLinks } from "./db";
import { startServerSync } from "./sync/serverSync";

import { checkPreloaded, setPreloaded, hydrateStores, hydrateOnStartup } from "./state/hydrate";
import { firstLoadBootstrap } from "./firstLoadBootstrap";

persistInventories();
persistItems();
persistCanvas();
persistWorkflows();
persistNodes();
persistSockets();
persistLinks();

const { closeAll } = useMenusStore.getState();

async function hydrateApp() {
    const alreadyPreloaded:boolean = await checkPreloaded();

    if (!alreadyPreloaded) {
        hydrateOnStartup();
        firstLoadBootstrap();
        setPreloaded(true);
        console.log('first load')
    } else {
        hydrateStores();
    };
};

async function resetAll() {
  useDomStore.getState().reset();
  useUIStore.getState().reset();
  useUserStore.getState().reset();
  useInventoriesStore.getState().reset();
  useItemsStore.getState().reset();
  useNodesStore.getState().reset();
  useLinksStore.getState().reset();
  localStorage.clear();

  indexedDB.deleteDatabase("invo");

  window.location.reload()
};


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true)
  const [loggedInUsername, setLoggedInUsername] = useState<string|null>('gmharper')

  useEffect(() => {
    hydrateApp();
  }, []);

  // UNHANDLED INPUTS
  useEffect(() => {
    const onEscKey = (e:KeyboardEvent) => {
      if (e.key === 'Escape') closeAll()
    };

    window.addEventListener('keydown', onEscKey, { capture: true })
  }, [])
  
  const appContext = useMemo(() => ({
    isLoggedIn, setIsLoggedIn, 
    loggedInUsername, setLoggedInUsername,
  }), [loggedInUsername, isLoggedIn])

  return (
    <AppContext.Provider value={appContext}>
      <ThemeProvider>
        <StateProvider>
          <div className='flex-1 flex-col max-w-screen w-screen max-h-screen h-screen items-start justify-start overflow-hidden'>
            <TopNavbar />
            <Main />

            <div className='absolute top-2 left-4 w-8 h-8 bg-white rounded-sm ring-1 ring-zinc-400 cursor-pointer'
              onClick={() => {
                resetAll()
              }}
            >
              <Refresh className='flex w-full min-h-full text-black items-center' />
            </div>

            <Backdrop />
            {/* <BotNavbar /> */}
          </div>
        </StateProvider>
      </ThemeProvider>
    </AppContext.Provider>
  )
}

export default App
