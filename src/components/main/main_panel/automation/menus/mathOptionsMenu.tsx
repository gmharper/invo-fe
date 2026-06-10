import { memo, useEffect } from "react";
import { Z } from "@/tools";
import { mathNodeTypes } from "@/types/node";
import { useMenusStore, useNodesStore } from "@/state";

// COMPONENTS
import { Tooltip } from "react-tooltip";

import { bodyStyling, colStyling, selectedStyling, pStyling } from '@/components/style/menuStyling';

function MathOption({ option='mathAdd' }:{
    option:string,
}):React.JSX.Element {
    const selectedOption = 'add'

    const setNodeProp = useNodesStore.getState().setNodeProperty
    
    return (
        <div className={selectedStyling(option, selectedOption)}
            onClick={(e:any) => { 

            }}
            data-tooltip-id='math_options_tooltip' data-tooltip-content={ '' }
        >
            <p className={pStyling}>{ '' }</p>
        </div>
    )
};

const MathOptionsMenu = memo(function MathOptionsMenu({ menu }:{
    menu:any,
}):React.JSX.Element {
    const mathNodeMenu = useMenusStore(s => s.menus['mathNodes'])

    useEffect(() => {
        if (mathNodeMenu && mathNodeMenu.open && mathNodeMenu.el) menu.openMenu(mathNodeMenu.el);
        else { 
            menu.closeMenu()
        };
    }, [mathNodeMenu.open]);

    return (
        <div className={bodyStyling}
            style={{ 
                visibility: 'hidden', 
                zIndex: Z['canvas_menus'],
                ...menu.floatingStyles
            }}
            {...menu.getFloatingProps()}
            ref={menu.refs.setFloating}
        >
            { /* MATH FUNCTIONS */ }
            <div className={colStyling}>
                { ['mathAdd', 'mathSubtract', 'mathMultiply', 'mathDivide', 'mathPow', 'mathSqrt', 'mathInvSqrt', 'mathAbs', 'mathLog', 'mathExp'].map((key:string) =>
                    <MathOption
                        option={key}
                    />
                )}
            </div>

            { /* MATH COMPARISON */ }
            <div className={colStyling}>
                { ['mathMin', 'mathMax', 'mathLThan', 'mathGThan'].map((key:string) =>
                    <MathOption
                        option={key} 
                    />
                )}
            </div>

            { /* MATH ROUNDING */ }
            <div className={colStyling}>
                { ['mathCeil', 'mathFloor', 'mathRound', 'mathStep', 'mathFract', 'mathMod'].map((key:string) => 
                    <MathOption
                        option={key} 
                    />
                )}
            </div>

            <Tooltip id='math_options_tooltip' place='bottom'/>
        </div>
    )
});

export default MathOptionsMenu