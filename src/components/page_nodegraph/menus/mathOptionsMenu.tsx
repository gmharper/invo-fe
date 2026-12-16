import { memo } from "react";

import { mathNodeTypes } from "@/types/node";

// COMPONENTS
import Menu from "@/components/style/menu/Menu";
import { Tooltip } from "react-tooltip";

// STATE
import { useNodesStore } from "@/state";

import { colStyling, selectedStyling, pStyling } from '@/components/style/menuStyling';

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
    return (
        <Menu id={'mathNodes'} menu={menu}>
            <div className='flex flex-col w-40'>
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
        </Menu>
    )
});

export default MathOptionsMenu