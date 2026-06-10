import { createContext } from "react"

type ThemeProps = {
    children?:any
}

type ThemeContext = {
    
}

export const ThemeContext = createContext({} as ThemeContext)

function ThemeProvider ({ children }:ThemeProps):React.JSX.Element {
    return (
        <ThemeContext.Provider value={{}}>
            { children? children : <></> }
        </ThemeContext.Provider>
    )
}

export default ThemeProvider