// IMPORTS
import { useEffect } from "react"

// COMPONENTS
import ProfileButton from "./ProfileButton"


function TopNavbar ({ }:{

}):React.JSX.Element {
    return (
        <div className='flex flex-row w-screen h-12 bg-black px-8 items-center'>
            <div className='flex-1' />
            <ProfileButton />
        </div>
    )
}

export default TopNavbar