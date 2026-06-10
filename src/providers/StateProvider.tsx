import { createContext, type Dispatch, type SetStateAction, useState } from "react"

type StateContext = {
    activeInventory:string,
    setActiveInventory:Dispatch<SetStateAction<string>>
}

type StateProps = {
    children?:any
}

export const StateContext = createContext({} as StateContext)


function StateProvider ({ children }:StateProps):React.JSX.Element {
    const [activeInventory, setActiveInventory] = useState('')
    
    return (
        <StateContext.Provider value={{
            activeInventory, setActiveInventory
        }}>
            { children? children : <></> }
        </StateContext.Provider>
    )
}

export default StateProvider
  