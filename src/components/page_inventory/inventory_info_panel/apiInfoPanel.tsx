// IMPORTS
import { useEffect, useState } from 'react';
import axios from 'axios';

// COMPONENTS
import { ListRow } from '@/components/style';
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { Divider } from '@mui/material';

type Props = {
    inventory:any,
    setEndpoints:Function
};

function ApiInfoPanel({ inventory, setEndpoints }:Props):React.JSX.Element {
    const [path, setPath] = useState((inventory.hasOwnProperty('path'))? inventory.path : '');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [apiData, setApiData]:any = useState({});

    function fetchRootApi(path:string) {
        setLoading(true)

        return axios
        .get(path)
        .then((res) => {
            return res.data
        })
        .catch((err) => {
            setError(err)
        })
        .finally(() => {
            setLoading(false)
        })
    };

    useEffect(() => {
        setPath(inventory.path)
        fetchRootApi(inventory.path)
        .then((data:any) => {
            setApiData(data)
        })
    }, [inventory.path]);

    const UsePathButton = (endpoints:any):React.JSX.Element => {
        return (
            <button className='bg-white px-2 text-black text-sm'
                onClick={() => { 
                    console.log(endpoints)
                    const endpointsArray = Object.keys(endpoints).map((key) => {
                        endpoints[key].index
                    })
                    setEndpoints(endpointsArray) 
                }}>
                Set Endpoints
            </button>
        )}

    return (
        <>
        { inventory? 
            <>
                { /* Path */ }
                <ListRow text={'PATH'} children={[
                    <div className='flex flex-row w-full h-6 space-x-1'>
                        <input className='flex flex-1 bg-white rounded-md h-6 text-black text-xs px-1'
                            value={path}
                            defaultValue={inventory.path}
                            onChange={ (e) => { setPath(e.target.value)} } />
                        <ArrowPathIcon className='bg-white rounded-md text-black cursor-pointer' onClick={() => { 
                            fetchRootApi(path)
                            .then((data:any) => { setApiData(data) })
                        }}/>
                    </div>
                ]} />

                <Divider sx={{ bgcolor: 'white' }}/>

                { /* Data */ }
                <h2 className='text-left font-bold'>API Response</h2>
                { Object.keys(apiData).map((key:string) =>
                    <ListRow text={key} children={[
                        <div className='flex flex-row w-full'>
                            <p>{ typeof(apiData[key]) }</p>
                            <div className='flex-1' />
                            { typeof(apiData[key])==='object'? <UsePathButton endpoints={apiData[key]}/> : <></> }
                        </div>
                    ]}
                    object={apiData[key]}
                    />
                )}
            </>
            :<></>
        }
        </>
    )
};

export default ApiInfoPanel;