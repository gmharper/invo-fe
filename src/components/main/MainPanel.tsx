// IMPORTS
import React, { useContext, useState } from "react"

import { AppContext } from "../../App"

// COMPONENTS
import { InventoriesBar } from "./inventories_bar/index.js"
import TabBar from "./tab_bar/TabBar.js"
import NewInventoryWindow from './newInventoryWindow.js'

import { 
    DashboardPanel,
    MainInventoryPanel, 
    QuickActionsPanel,
    AlertsPanel,
    AutomationPanel,
    GithubPanel,
    SecurityPanel,
    BrowsePanel
} from './main_panel/'

type MainProps = {
}

const panel_styling = 'relative dark flex w-full h-full ring-1 ring-zinc-700 rounded-md overflow-hidden '

function MainPanel ({ }:MainProps):React.JSX.Element {
    const { loggedInUsername } = useContext(AppContext)

    const [selectedTab, setSelectedTab] = useState('automation')

    const [newInventoryWindowOpen, setNewInventoryWindowOpen] = useState(false)

    return (
        <div className='darker flex-1 flex-col w-full h-full items-center content-center overflow-hidden'>
            <InventoriesBar openNewInventoryWindow={() => { setNewInventoryWindowOpen(true) }} />

            <TabBar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />

            <div className='flex w-full h-full px-5 pb-5 pt-1'>
            {  
                selectedTab==='dashboard' ?         <DashboardPanel styling={panel_styling} />

                : selectedTab==='inventory' ?       <MainInventoryPanel styling={panel_styling} />

                : selectedTab==='quick_actions' ?   <QuickActionsPanel styling={panel_styling} />

                : selectedTab==='alerts' ?          <AlertsPanel styling={panel_styling} />

                : selectedTab==='automation' ?      <AutomationPanel styling={panel_styling} />

                : selectedTab==='github' ?          <GithubPanel styling={panel_styling} />

                : selectedTab==='security' ?        <SecurityPanel styling={panel_styling} />

                : selectedTab==='browse' ?          <BrowsePanel styling={panel_styling} />
                : <></>
            }
            </div>
            
            <NewInventoryWindow modalOpen={newInventoryWindowOpen} handleClose={() => { setNewInventoryWindowOpen(false) }}/>
        </div>
    )
}

export default MainPanel