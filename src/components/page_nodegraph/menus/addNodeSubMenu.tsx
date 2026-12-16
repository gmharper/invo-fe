import { memo } from "react";

import { Menu, MenuEntry } from "@/components/style";

import {
    inputNodeTypes,
    mathNodeTypes, mathCompareNodeTypes, mathRoundNodeTypes, mathTrigNodeTypes,
    vectorMathNodeTypes,
    convertorNodeTypes,
    stringNodeTypes,
    colorNodeTypes,
    arrayNodeTypes,
    tableNodeTypes,
    jsonNodeTypes,
    layoutNodeTypes,
    outputNodeTypes,
    debugNodeTypes,
} from '@/types/node';

// STATE
import { useCanvasStore, useMenusStore } from "@/state";
const { setProperty } = useCanvasStore.getState();

const entries:any = {
    'input':            { name: 'Input', nodes:inputNodeTypes },

    'div1':             { name: 'Divider'},

    'convertor':        { name: 'Convertor', nodes:convertorNodeTypes },

    'div2':             { name: 'Divider'},

    'math':             { name: 'Math', nodes:mathNodeTypes },
    'mathCompare':      { name: 'Compare', nodes:mathCompareNodeTypes },
    'mathRound':        { name: 'Rounding', nodes:mathRoundNodeTypes },
    'mathTrig':         { name: 'Trigonometry', nodes:mathTrigNodeTypes },
    'vectorMath':       { name: 'Vector Math', nodes:vectorMathNodeTypes },

    'div3':             { name: 'Divider' },

    'string':           { name: 'String', nodes:stringNodeTypes },
    'color':            { name: 'Color', nodes:colorNodeTypes },
    'array':            { name: 'Array', nodes:arrayNodeTypes },
    'table':            { name: 'Table', nodes:tableNodeTypes },
    'json':             { name: 'Json', nodes:jsonNodeTypes },

    'div4':             { name: 'Divider' },

    'layout':           { name: 'Layout', nodes:layoutNodeTypes },
    'output':           { name: 'Output', nodes:outputNodeTypes },

    'div5':             { name: 'Divider' },

    'debug':            { name: 'Debug', nodes:debugNodeTypes }
};

const AddNodeSubmenu = memo(function AddNodeSubmenu({ menu }:{ menu:any }) {
    const id = useMenusStore(s => { 
        const addNodeSubmenu = s.menus.get('addNodeSubmenu');
        if (!addNodeSubmenu || !addNodeSubmenu.props) return null;
        const id = addNodeSubmenu.props.id;

        if (!id) return null;

        return addNodeSubmenu.props.id;
    });

    return (
        <Menu id={'addNodeSubmenu'} menu={menu}>
            <div className='flex flex-col w-40'>
            {
                id && Object.entries(entries[id].nodes()).map(([key, entry]:[key:string, entry:any]) => {
                    if (entry.name==='Divider') return <div className='flex w-full h-[1px]' />

                    return <MenuEntry 
                        text={entry.defaultName}
                        onClick={(_props:any, e:any) => { setProperty('addingNode', { e, operation:id, type:key, name:entry.name } )}}
                    />
                })
            }
            </div>
        </Menu>
    )
});

export default AddNodeSubmenu;