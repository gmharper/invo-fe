import { createContext, useCallback, useLayoutEffect, useState } from "react"

type AppContext = {
    getWindowSize:Function
}

type AppProps = {
    children?:any
}

export const AppContext = createContext({} as AppContext)

function AppProvider ({ children }:AppProps) {
    
    const getWindowSize = useCallback(() => {
        const [size, setSize] = useState([0, 0]);
        useLayoutEffect(() => {
        function updateSize() {
            setSize([window.innerWidth, window.innerHeight]);
        }

        window.addEventListener('resize', updateSize);
        updateSize();

        return () => window.removeEventListener('resize', updateSize);
        }, []);

        return size;
    }, [] )

    return (
        <AppContext.Provider value={{ getWindowSize }}>
            { children }
        </AppContext.Provider>
    )
}

export default AppProvider