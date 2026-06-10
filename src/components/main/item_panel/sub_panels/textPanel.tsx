// IMPORTS
import type { Dispatch, SetStateAction } from "react"

// COMPONENTS

// TYPES
type TextProps = {
    item:any,
}

function TextPanel({ item }:TextProps) {
    return (
        <>
            { item? 
                <></>
                : <></>
            }
        </>
    )
}

export default TextPanel