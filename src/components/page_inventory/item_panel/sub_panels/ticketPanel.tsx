// IMPORTS
import { useState } from 'react';

// COMPONENTS
import { PanelRow } from '@/components/style';
import { ArrowDropDown } from '@mui/icons-material';

// TYPES
import { progressTypes } from '@/types/progressTypes';
import { priorityTypes } from '@/types';

const Progresses:any = {
    '0':      { id: 0, name: 'To Do' },
    '1':      { id: 1, name: 'In Progress' },
    '2':      { id: 2, name: 'Completed' },
    '3':      { id: 3, name: 'Closed' }
};

const Priorities:any = {
    '0':      { id: 0, name: 'Lowest' },
    '1':      { id: 1, name: 'Low' },
    '2':      { id: 2, name: 'Medium' },
    '3':      { id: 3, name: 'High' },
    '4':      { id: 4, name: 'Highest' }
};

// STATE
import { useMenusStore, useItemsStore } from '@/state';
const { toggleMenu } = useMenusStore.getState();
const { setItem } = useItemsStore.getState();

const selectorStyling = 'menu_button panel2 flex w-40 min-h-full h-full ring-1 rounded-sm items-center cursor-pointer px-2';

function TicketPanel({ item, collaborators=[] }:{
    item:any,
    collaborators:Array<any>
}) {
    const [dateDue, setDateDue] = useState(item && item.hasOwnProperty('date_due')? item.date_due : 0);

    function handleDateDueChange(date:number) {
        setDateDue(date);
    };

    return(
        <>
        { item? 
            <>
                <PanelRow name='Assignee'>
                    <div className={selectorStyling}
                        id='open_assignee_menu'
                        onClick={(e:any) => { toggleMenu('collaborators', { el:e.currentTarget }); }}
                    >
                        <p className='text flex w-full text-sm font-bold'>
                            { item.hasOwnProperty('assignee') ? item.assignee : '' }
                        </p>
                        { <ArrowDropDown /> }
                    </div>
                </PanelRow>

                <PanelRow name='Date due'>
                    <div className={selectorStyling} >
                        <input className='input flex w-full h-full text-black text-sm cursor-pointer'
                            type='date'
                            value={dateDue}
                            onChange={(e:any) => { setItem(item._id, { dateDue:e.target.value }) }}
                        />
                    </div>
                </PanelRow>

                <PanelRow name='Progress'>
                    <div className={selectorStyling}
                        id='open_progress_menu'
                        onClick={(e:any) => { toggleMenu('progresses', { el:e.currentTarget }); }}
                    >
                        <p className='text flex w-full text-sm font-bold'>
                            { Progresses[item.hasOwnProperty('progress') ? String(item.progress) : '0'].name }
                        </p>
                        { <ArrowDropDown /> }
                    </div>
                </PanelRow>

                <PanelRow name='Priority'>
                    <div className={selectorStyling}
                        id='open_priority_menu'
                        onClick={(e:any) => { toggleMenu('priorities', { el:e.currentTarget }); }}
                    >
                        <p className='text flex w-full text-sm font-bold'>
                            { Priorities[item.hasOwnProperty('priority') ? String(item.priority) : '2'].name }
                        </p>
                        { <ArrowDropDown /> }
                    </div>
                </PanelRow>

                <PanelRow name='Subtasks'>
                    <div className={selectorStyling}>

                    </div>
                </PanelRow>
            </>
            : <></>
        }
        </>
    )
}

export default TicketPanel