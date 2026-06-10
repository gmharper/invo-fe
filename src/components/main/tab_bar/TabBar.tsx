// IMPORTS
import { type Dispatch, type SetStateAction, useEffect } from 'react'

// COMPONENTS
import TabButton from '../../style/tabButton'

// TYPES
type TabProps = {
    selectedTab:string
    setSelectedTab:Dispatch<SetStateAction<string>>
}

type TabBarButtonProps = {
    id:string,
    text:string
}

const tab_bar_buttons:any = {
    'dashboard':        { name: 'Dashboard' },
    'inventory':        { name: 'Inventory' },
    'quick_actions':    { name: 'Quick Actions' },
    'alerts':           { name: 'Alerts' },
    'automation':       { name: 'Automation' },
    'github':           { name: 'Github' },
    'security':         { name: 'Security' },
}

function TabBar({ selectedTab, setSelectedTab }:TabProps) {
    return (
        <div className='flex flex-row w-full min-h-9 h-9 space-x-4 px-12 items-center border-b-1 border-zinc-900'>
            { Object.keys(tab_bar_buttons).map((key:string) => {
                return <TabButton id={key} text={tab_bar_buttons[key].name} selected={selectedTab} setSelected={setSelectedTab} />
            }
            )}

            <div className='flex-1' />

            <TabButton id={'browse'} text={'Browse'} selected={selectedTab} setSelected={setSelectedTab} />

            {/* <div className='flex-1' /> */}
        </div>
    )
}

export default TabBar