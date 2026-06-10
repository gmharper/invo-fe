// IMPORTS
import { type Dispatch, type SetStateAction, useEffect, useState } from 'react'

// COMPONENTS
import { ListRow } from '../../../style/'
import { Divider } from '@mui/material'

// TYPES
type ApiProps = {
    item:any
}

function ApiPanel({ item }:ApiProps):React.JSX.Element {

    const CustomListRow = (dataObject:any, key:string):React.JSX.Element => {
        return (
            <ListRow text={key} 
                children={[
                    <div className='flex flex-row w-full h-6 bg-white rounded-md px-2 items-center'>
                    { (typeof(dataObject[key])==='object') ? 
                        <div className='flex flex-row w-full space-x-2 items-center'>
                            <p className='text-black text-left text-sm '>
                                { 'Object (' +Object.keys(dataObject[key]).length +')' }
                            </p>
                                
                            { /* Key Names */ }
                            <div className='flex flex-row h-full bg-zinc-300 rounded-md space-x-1 items-center overflow-hidden p-1'>
                                { Object.keys(dataObject[key]).map((key:string, i:number) => 
                                    <p className='text-black text-xs truncate'>{ key +' |' }</p>)}
                            </div> 
                        </div>
                        : <p className='text-black text-left text-sm'>{ dataObject[key] }</p>
                    }
                    </div>
            ]}
                object={(typeof(dataObject[key])==='object')? dataObject[key] : {}}
            />
        )
    }

    return (
        <>
        {
            item? 
            <>
                { /* Data */ }
                <h2 className='text-left font-bold'>Data</h2>

                { (item.hasOwnProperty('json') && typeof(item.json)==='object' && Array.isArray(item.json))?
                <div>  
                { item.json.map((dataObject:any) => { 
                    if ((typeof(dataObject)==='object') && !Array.isArray(dataObject)) {
                        return (
                            <div className='flex flex-col space-y-1'>
                            { /* Data Heading */ }
                            {/* { (dataObject.hasOwnProperty('name') && typeof(dataObject.name==='string'))? <p>{ String(dataObject.name) }</p> : <p>Data</p> } */}
                            { 
                                dataObject.hasOwnProperty('data') && typeof(dataObject.data)==='object'? 
                                Object.keys(dataObject.data).map((key) => CustomListRow(dataObject.data, key)) : <></> 
                            }
                            </div>
                        )
                    } else { return <></> }
                }) }
                </div>
                : <></> 
            }
            </>
            : <></>
        }
        </>
    )
}

export default ApiPanel