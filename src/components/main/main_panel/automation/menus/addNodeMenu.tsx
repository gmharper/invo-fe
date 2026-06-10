// IMPORTS
import { useEffect, useState, memo, useContext } from 'react';
import useMenu from '@/scripts/hooks/useMenu';

// COMPONENTS
import { ArrowRight } from '@mui/icons-material';
import { bodyStyling, colStyling, entryStyling, pStyling } from '@/components/style/menuStyling';

// TYPES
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
} from '@/types/node'

import { useNodesStore, useMenusStore } from '@/state';
import { CanvasContext } from '../../automationPanel';
import { Z } from '@/tools';

const { openMenu, closeMenu, closeAll } = useMenusStore.getState();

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

const AddNodeMenu = memo(function AddNodeMenu({ menu }:{
    menu:any,
}):React.JSX.Element {
    const { getRelativeMousePosition, addNodeToCanvas } = useContext(CanvasContext);

    const addNodeMenu = useMenusStore(s => s.menus['addNode']);

    const [searchInput, setSearchInput] = useState('');

    const nodesMenu = useMenu('right-start');
    const [selectedMenu, setSelectedMenu] = useState('');
    
    useEffect(() => {
        if (addNodeMenu && addNodeMenu.open && addNodeMenu.el) menu.openMenu(addNodeMenu.el);
        else { 
            menu.closeMenu();
            nodesMenu.closeMenu();
        };
    }, [addNodeMenu]);

    function NodesList({ operation, nodes }:{ operation:string, nodes:any }):React.JSX.Element {
        return (
            <div className={colStyling}>
            { Object.keys(nodes).map((option:string) =>
                <div className={entryStyling}
                    onPointerUp={(e:any) => {
                        closeAll();
                        addNodeToCanvas(e, operation, option);
                    }}
                >
                    <p className={pStyling}>{ nodes[option].defaultName }</p>
                </div>
            )}
            </div>     
        )
    };

    return (
        <div className={bodyStyling +'w-45'}
            style={{ 
                visibility: 'hidden', 
                zIndex: Z['canvas_menus'],
                ...menu.floatingStyles
            }}
            ref={menu.refs.setFloating}
            { ...menu.getFloatingProps() }
        >
            <div className={colStyling}>
                { Object.entries(entries).map(([key, value]:[key:string, value:any]) => {
                    if (value.name==='Divider') return <div className='divider my-[1px]' />

                    return (
                        <div className={entryStyling}
                            onMouseEnter={(e:any) => {
                                nodesMenu.closeMenu();
                                nodesMenu.refs.setReference(e.currentTarget);
                                setSelectedMenu(key);
                                if (!nodesMenu.open.current) nodesMenu.openMenu();
                            }}
                        >
                            <p className={pStyling}>{ value.name ?? key }</p>
                            <div className='flex-1' />
                            <ArrowRight />
                        </div>
                    )
                })}     
            </div>

            <div className={bodyStyling +'w-45'}
                ref={nodesMenu.refs.setFloating}
                style={{ 
                    visibility:'hidden', 
                    ...nodesMenu.floatingStyles 
                }}
                { ...nodesMenu.getFloatingProps() }
            >
                <NodesList operation={selectedMenu} nodes={entries[selectedMenu]?.nodes() ?? []} />
            </div>
        </div>
    )
});

export default AddNodeMenu;