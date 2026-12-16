import { useState, type Dispatch, type SetStateAction } from "react";

// COMPONENTS
import { Tooltip } from "react-tooltip";
import { Field } from './';
import { bodyStyling, colStyling, rowStyling, pStyling,
    NodeTag,
} from "./style";

export function NodeString({ nodeId, nodeType }:{
    nodeId:string,
    nodeType:string
}):React.JSX.Element {
    const [error, setError] = useState<any | null>(null)

    const [selectedOption, setSelectedOption] = useState(nodeType)

    return (
        <div className={bodyStyling}>
            <NodeTag nodeId={nodeId}/>

            <div className={rowStyling}>
                <div className='flex w-full h-6 rounded-sm ring-1 bg-zinc-800 ring-zinc-500 cursor-pointer hover:bg-zinc-700'
                    onClick={(e:any) => { 
                    }}
                >
                    <p className={pStyling}>{ nodeType }</p>
                    <div className='flex-1' />
                    {/* <div className='flex p-1'>
                        { stringOptionsMenu.open? <ChevronDownIcon />: <ChevronRightIcon /> }
                    </div> */}
                </div>
            </div>

            { !error? getStringComponent(selectedOption, nodeId, setError) : <></> }

            <Tooltip id='node_string_tooltip' place='bottom' />
        </div>
    )
};

function getStringComponent(
    option:string, 
    nodeId:string,
    setError:Dispatch<SetStateAction<any>>
) {
    switch (option) {
        case 'length':
            return <StringLength nodeId={nodeId} setError={setError}/>
        case 'capitalize':
            return <StringCapitalize nodeId={nodeId} setError={setError}/>
        case 'toUpper':
            return <StringToUpper nodeId={nodeId} setError={setError}/>
        case 'toLower':
            return <StringToLower nodeId={nodeId} setError={setError}/>
        case 'substr':
            return <StringSubstr nodeId={nodeId} setError={setError}/>
        case 'replace':
            return <StringReplace nodeId={nodeId} setError={setError}/>
        case 'search':
            return <></>
        case 'includes':
            return <></>
        case 'indexOf':
            return <></>
        case 'lastIndexOf':
            return <></>
    };
};


function StringLength({ nodeId, setError }:{
    nodeId:string,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} fieldType={'string'} text={'input'} />
            <Field nodeId={nodeId} idx={0} inputType={1} fieldType={'number'} text={'output'} />
        </div>
    )
};

function StringCapitalize({ nodeId, setError }:{
    nodeId:string,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} fieldType={'string'} text={'input'} />
            <Field nodeId={nodeId} idx={0} inputType={1} fieldType={'string'} text={'output'} />
        </div>
    )
};

function StringToUpper({ nodeId, setError }:{
    nodeId:string,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} fieldType={'string'} text={'input'} />
            <Field nodeId={nodeId} idx={0} inputType={1} fieldType={'string'} text={'output'} />
        </div>
    )
};

function StringToLower({ nodeId, setError }:{
    nodeId:string,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} fieldType={'string'} text={'input'} />
            <Field nodeId={nodeId} idx={0} inputType={1} fieldType={'string'} text={'output'} />
        </div>
    )
};

function StringSubstr({ nodeId, setError }:{
    nodeId:string,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} fieldType={'string'} text={'input'} />
            <Field nodeId={nodeId} idx={0} inputType={1} fieldType={'string'} text={'output'} />
        </div>
    )
};

function StringReplace({ nodeId, setError }:{
    nodeId:string,
    setError:Dispatch<SetStateAction<any>>
}):React.JSX.Element {
    return (
        <div className={colStyling}>
            <Field nodeId={nodeId} idx={0} inputType={0} fieldType={'string'} text={'input'} />
            <Field nodeId={nodeId} idx={0} inputType={1} fieldType={'string'} text={'output'} />
        </div>
    )
};