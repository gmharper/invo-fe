// IMPORTS
import { useState, memo, useContext } from 'react';

import useMenu from '@/scripts/hooks/useMenu';

// COMPONENTS
import { Menu, MenuEntry } from '@/components/style';

// TYPES


// STATE
import { useMenusStore } from '@/state';
const { openMenu } = useMenusStore.getState();

const entries:any = {
    'input':            { name: 'Input' },

    'div1':             { name: 'Divider'},

    'convertor':        { name: 'Convertor' },

    'div2':             { name: 'Divider'},

    'math':             { name: 'Math' },
    'mathCompare':      { name: 'Compare' },
    'mathRound':        { name: 'Rounding' },
    'mathTrig':         { name: 'Trigonometry' },
    'vectorMath':       { name: 'Vector Math' },

    'div3':             { name: 'Divider' },

    'string':           { name: 'String' },
    'color':            { name: 'Color' },
    'array':            { name: 'Array' },
    'table':            { name: 'Table' },
    'json':             { name: 'Json' },

    'div4':             { name: 'Divider' },

    'layout':           { name: 'Layout' },
    'output':           { name: 'Output' },

    'div5':             { name: 'Divider' },

    'debug':            { name: 'Debug' }
};

const AddNodeMenu = memo(function AddNodeMenu({ menu }:{
    menu:any,
}):React.JSX.Element {
    const [searchInput, setSearchInput] = useState('');

    return (
        <Menu id={'addNode'} menu={menu}>
            <div className='flex flex-col w-40'>
            { Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                if (value.name==='Divider') return <div className='divider my-[1px]' />

                return (
                    <MenuEntry 
                        text={value.name}
                        hoverable={true}
                        onHover={(props:any, e:any) => {
                            openMenu('addNodeSubmenu', { open:true, el:e.currentTarget, props:{ id:key } })
                        }}
                    />
                )
            })}   
            </div>
        </Menu>
    )
});

export default AddNodeMenu;