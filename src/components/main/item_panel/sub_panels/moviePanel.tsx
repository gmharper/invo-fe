// IMPORTS
import type { Dispatch, SetStateAction } from 'react';

// COMPONENTS
import { ListRow } from '../../../style/'

// TYPES
type MovieProps = {
    item:any,
}

function getRuntime(runtime:number) {
    let runtimeString = ''

    let d:number = runtime;
    var h = Math.floor(d / 3600);
    var m = Math.floor(d % 3600 / 60);
    var s = Math.floor(d % 3600 % 60);

    var hDisplay = h > 0 ? h + (h == 1 ? " h " : " h ") : "";
    var mDisplay = m > 0 ? m + (m == 1 ? " m " : " m ") : "";
    var sDisplay = s > 0 ? s + (s == 1 ? " s" : " s") : "";
    
    runtimeString = hDisplay + mDisplay; 

    return runtimeString
}

function MoviePanel({ item }:MovieProps) {
    return (
        <>
        { item?
            <>
                <ListRow text={'IMDB REF'} children={[
                    <p className='text-black text-xs'>{ item.hasOwnProperty('imdb_ref')? item.imdb_ref : '' }</p>
                ]} />

                <ListRow text={'RELEASE YEAR'} children={[
                    <p className='text-black text-xs'>{ item.hasOwnProperty('release_year')? item.release_year : '' }</p>
                ]} />
                
                <ListRow text={'CERTIFICATE'} children={[
                    <p className='text-black text-xs'>{ item.hasOwnProperty('certificate')? item.certificate : '' }</p>
                ]} />

                <ListRow text={'RUNTIME'} children={[
                    <p className='text-black text-xs'>{ item.hasOwnProperty('runtime')? getRuntime(item.runtime) : '' }</p>
                ]} />
            </>
            :
            <></>
        }
        </>
    )
}

export default MoviePanel