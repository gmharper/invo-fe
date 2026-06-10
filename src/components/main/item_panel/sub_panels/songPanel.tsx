// IMPORTS
import type { Dispatch, SetStateAction } from "react"

// COMPONENTS

// TYPES
type SongProps = {
    item:any,
}

function SongPanel({ item }:SongProps) {
    return (
        <>
        { item? 
            <div>

            </div>
            : <></>
        }
        </>
    )
}

export default SongPanel