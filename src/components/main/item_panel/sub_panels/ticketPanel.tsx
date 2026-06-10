// IMPORTS
import { useContext, useEffect, useState, type Dispatch, type SetStateAction } from 'react'

// COMPONENTS
import { ListRow } from '../../../style/'
import { Menu, MenuItem } from '@mui/material'
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

// TYPES
import type { Ticket } from '../../../../classes'
import { AppContext } from '../../../../App'

type TicketProps = {
    item:Ticket,
    collaborators:Array<any>
}

const Progresses:any = {
    '0':      { id: 0, name: 'To Do' },
    '1':      { id: 1, name: 'In Progress' },
    '2':      { id: 2, name: 'Completed' },
    '3':      { id: 3, name: 'Closed' }
}

const Priorities:any = {
    '0':      { id: 0, name: 'Lowest' },
    '1':      { id: 1, name: 'Low' },
    '2':      { id: 2, name: 'Medium' },
    '3':      { id: 3, name: 'High' },
    '4':      { id: 4, name: 'Highest' }
}

function TicketPanel({ item, collaborators=[] }:TicketProps) {
    const { setUserItems } = useContext(AppContext)

    const [dateDue, setDateDue] = useState(item && item.hasOwnProperty('date_due')? item.date_due : 0)

    const assigneeMenuAnchor = document.getElementById('open_assignee_menu')
    const [assigneeMenuOpen, setAssigneeMenuOpen] = useState(false)

    const progressMenuAnchor = document.getElementById('open_progress_menu')
    const [progressMenuOpen, setProgressMenuOpen] = useState(false)

    const priorityMenuAnchor = document.getElementById('open_priority_menu')
    const [priorityMenuOpen, setPriorityMenuOpen] = useState(false)

    function handleDateDueChange(date:number) {
        setDateDue(date)
    }

    const AssigneeMenu = ():React.JSX.Element => <Menu
            anchorEl={assigneeMenuAnchor}
            open={assigneeMenuOpen}
            onClose={() => { setAssigneeMenuOpen(false) }}
        >
        { collaborators && collaborators.length>0 ? collaborators.map((collaborator:any) => 
            <MenuItem onClick={() => {
                setAssigneeMenuOpen(false)
            }}>
                <p className='text-black text-sm'>{ (collaborator && collaborator.hasOwnProperty('name'))? collaborator.name : '' }</p>
            </MenuItem> ) 
            : <></>
        }
        </Menu>

    const ProgressMenu = ():React.JSX.Element => <Menu
            className='flex w-full h-full cursor-pointer'
            anchorEl={progressMenuAnchor}
            open={progressMenuOpen}
            onClose={() => { setProgressMenuOpen(false) }}
            onClick={() => { setProgressMenuOpen(!progressMenuOpen)}}
        >
        { Object.keys(Progresses).map((progress:string) => 
            <MenuItem className='flex flex-row'
                onClick={() => { 
                    // setUserItems
                    setProgressMenuOpen(false)
                }} 
            >
                <p className='text-black text-sm'>{ Progresses[progress].name }</p>
            </MenuItem>
        )}
        </Menu>

    const PriorityMenu = ():React.JSX.Element => <Menu
            className='flex w-full h-full'
            anchorEl={priorityMenuAnchor}
            open={priorityMenuOpen}
            onClose={() => { setPriorityMenuOpen(false) }}
        >
        { Object.keys(Priorities).map((priority:string) => 
            <MenuItem className='flex flex-row text-black text-xs'
                onClick={() => {
                    // setUserItems
                    setPriorityMenuOpen(false)
                }}
            >
                <p className='text-black text-sm'>{ Priorities[priority].name }</p>
            </MenuItem>
        )}
        </Menu>

    return(
        <>
        { item? 
            <>
                <ListRow text='ASSIGNEE' children={[
                    <div className='flex w-full h-full bg-white rounded-md items-center px-1'
                        id='open_assignee_menu'
                        onClick={() => {
                            
                            setAssigneeMenuOpen(!assigneeMenuOpen) 
                        }}
                    >
                        <p className='flex w-full text-sm text-black font-bold'>
                            { item.hasOwnProperty('assignee') ? item.assignee : '' }
                        </p>
                        { assigneeMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/> }
                    </div>
                ]}/>

                <ListRow text='DATE DUE' children={[
                    <div className='flex w-full h-full rounded-md items-center'>
                        <input className='flex w-full h-full bg-black rounded-md text-black text-sm cursor-pointer'
                            type='date'
                            onChange={(e:any) => { handleDateDueChange(e.target.value) }}
                        />
                    </div>
                ]}/>

                <ListRow text='PROGRESS' children={[
                    <div className='flex w-full h-full bg-white rounded-md items-center cursor-pointer px-1'
                        id='open_progress_menu'
                        onClick={() => { setProgressMenuOpen(!progressMenuOpen) }}
                    >
                        <p className='flex w-full text-sm text-black font-bold'>
                            { Progresses[item.hasOwnProperty('progress') ? String(item.progress) : '0'].name }
                        </p>
                        { progressMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/> }
                    </div>
                ]}/>

                <ListRow text='PRIORITY' children={[
                    <div className='flex w-full h-full bg-white rounded-md items-center cursor-pointer px-1'
                        id='open_priority_menu'
                        onClick={() => { setPriorityMenuOpen(!priorityMenuOpen) }}
                    >
                        <p className='flex w-full text-sm text-black font-bold'>
                            { Priorities[item.hasOwnProperty('priority') ? String(item.priority) : '2'].name }
                        </p>
                        { priorityMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/> }
                    </div>
                ]}/>

                <ListRow text='SUBTASKS' children={[
                    <div className='flex w-full h-full bg-white rounded-md items-center'>

                    </div>
                ]}/> 

                <AssigneeMenu />
                <ProgressMenu />
                <PriorityMenu />
            </>
            : <></>
        }
        </>
    )
}

export default TicketPanel