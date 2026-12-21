import { memo, useContext, useEffect, useLayoutEffect, useState } from "react";

// SCRIPTS
import { useNavigate } from "react-router";
import { logout } from "@/scripts/auth/logout";

// COMPONENTS
import { Background, Shapes } from "../background";
import { ArrowRight } from "@mui/icons-material";
import { ArrowTrendingUpIcon } from "@heroicons/react/24/outline";

import { useUIStore } from "@/state";
import { AppContext } from "@/App";

const headingStyling = 'text-2xl font-bold flex w-full justify-left select-none text-shadow-xl ';
const pStyling = 'text flex h-full items-center justify-center select-none ';
const buttonStyling = 'flex min-h-12 h-12 ring-2 rounded-sm cursor-pointer ';

const tabs:Record<string, any> = {
    'inventories':      { name:'Inventories' },
    'items':            { name:'Items' },
    'node_editor':      { name:'Node editor' },
    'automation':       { name:'Automation' },
    'insights':         { name:'Insights' },
    'tools':            { name:'Tools' },

    'browse':           { name:'Browse' }
};

const PageHome = memo(function PageHome() {
    const { isLoggedIn, setIsLoggedIn, setLoggedInUsername } = useContext(AppContext);
    const navigate = useNavigate();

    const theme = useUIStore(s => s.theme);
    
    const [selectedTab, setSelectedTab] = useState<string>('inventories');

    const [windowSize, setWindowSize] = useState([0, 0]);
    
    useLayoutEffect(() => {
        function updateSize() {
            setWindowSize([window.innerWidth, window.innerHeight]);
        }

        window.addEventListener('resize', updateSize);
        updateSize();

        return () => window.removeEventListener('resize', updateSize);
    }, []);

    useEffect(() => {
        const onWheel = (e:any) => {

        };

        window.addEventListener('wheel', onWheel);
    }, [])

    const Body = () => {
        return (
            <div className='relative flex flex-col space-y-4'>
                <div className=''>
                    <h1 className={headingStyling +'truncate'}
                        style={{}}
                    >
                        Data made simple.
                    </h1>
                </div>

                {/* 
                <div className='relative flex w-160'>
                    <h1 className={headingStyling}>data made easy.</h1>
                </div> 
                */}

                <div className='relative flex flex-col space-y-1'>
                    <div className='panel2 rounded-full px-2'>
                        <p className={pStyling +'text-xl justify-start text-left'}>Collate and manage data in a unique inventory/item system.</p>
                    </div>
                    <div className='panel2 rounded-full px-2'>
                        <p className={pStyling +'text-xl justify-start text-left'}>Manipulate, automate and interpret with nodes, machines and graphs.</p>
                    </div>
                </div>

                <div className='relative flex flex-row items-center justify-start px-2'
                    onClick={() => {
                        navigate("/documentation")
                    }}
                >
                    <p className={'text flex text-sm font-bold hover:underline cursor-pointer justify-start'}>View the full documentation here</p>
                    <ArrowRight className='icon flex h-full justify-center items-center' />
                </div>
            </div>
        )
    };

    const Card = ({ children }:{ children?:React.JSX.Element }) => {
        return (
            <div className='flex w-full min-h-120 h-120 ring-1 '>
                { children }
            </div>
        )
    };

    const SignInButton = () => {
        return (
            <div className={buttonStyling +'ring-white w-50 bg-gradient-to-br from-[#42f54e] to-[#7e22ce] shadow-[0_6px_18px_rgba(147,51,234,0.35)]'}
                onClick={() => { 
                    if (isLoggedIn) navigate("/dashboard")
                    else navigate('/login');
                }}
            >
                <p className={pStyling +'w-full text-lg font-bold'}>Get Started</p>
            </div>
        )
    };

    const ContinueButton = () => {
        return (
            <div className={buttonStyling +'ring-white w-50 panel2 shadow-sm shadow-black'}
                onClick={() => { 
                    if (isLoggedIn) logout(setIsLoggedIn, setLoggedInUsername)
                    navigate('/dashboard')
                }}
            >
                <p className={pStyling +'w-full text-lg font-bold'}>Continue as Guest</p>
            </div>
        )
    };

    return (
        <div className='relative flex w-screen min-h-screen h-screen'
            style={{ pointerEvents:"none" }}
        >
            <Background speed={1} dots shapes />

            <Shapes />

            <div className='relative flex flex-col w-full py-8 items-center overflow-y-scroll'>     
                <div className='relative flex flex-col max-w-300 xl:w-300 w-200 min-h-300 items-center ring-1 rounded-xl overflow-hidden mb-32'
                    style={{ background: theme?.type==='dark'? 'rgba(5, 5, 5, 1)' : 'rgba(255, 255, 255, 1)' }}
                >
                    <div className='relative bg-dots flex w-full'>
                        <Background speed={1} shapes />
                        {
                            (windowSize[0] > 1280)?
                            <div className='bar flex flex-row w-full px-24 py-12 space-x-4'>
                                <Body />

                                <div className='flex-1' />

                                <div className='absolute flex h-full top-12 right-75 py-8'>
                                    <ArrowTrendingUpIcon className='icon w-32 h-32' />
                                </div>
                                
                                <div className='relative flex flex-col h-full space-y-4 justify-center'>
                                    <SignInButton />
                                    <ContinueButton />
                                </div>
                            </div>
                            :
                            <div className='flex flex-col w-full px-16 py-4 space-y-4'>
                                <Body />

                                <div className='relative flex flex-row w-full space-x-4'>
                                    <SignInButton />
                                    <ContinueButton />
                                </div>
                            </div>
                        }
                    </div>

                    <div className='divider flex w-full min-h-[1px]' />

                    <div className='relative flex flex-col w-full min-h-200 h-200 px-12 py-4 items-center'>
                        { /* BACKGROUND */ }
                        <div className='absolute inset-0 w-full h-full pointer-events-none' />
                        
                        <div className='flex flex-row h-8 ring-1 rounded-lg overflow-hidden shadow-[0_6px_18px_rgba(147,51,234,0.35)]'>
                            <div className={'flex w-30 h-full border-r-1 border-zinc-900 items-center justify-center cursor-pointer ' +(selectedTab==='inventories'? 'bg-gradient-to-br from-[#251c4d] to-[#7e22ce]' : 'panel2')}
                                onClick={() => { setSelectedTab("inventories") }}
                            >
                                <p className={'select-none '+(selectedTab==='inventories'? 'text-white font-bold' : 'text')}>Inventories</p>
                            </div>

                            <div className={'flex w-30 h-full border-r-1 border-zinc-900 items-center justify-center cursor-pointer ' +(selectedTab==='items'? 'bg-gradient-to-br from-[#251c4d] to-[#7e22ce]' : 'panel2')}
                                onClick={() => { setSelectedTab("items") }}
                            >
                                <p className={'select-none '+(selectedTab==='items'? 'text-white font-bold' : 'text')}>Items</p>
                            </div>

                            <div className={'flex w-30 h-full items-center justify-center cursor-pointer ' +(selectedTab==='nodes'? 'bg-gradient-to-br from-[#251c4d] to-[#7e22ce]' : 'panel2')}
                                onClick={() => { setSelectedTab("nodes") }}
                            >
                                <p className={'select-none '+(selectedTab==='nodes'? 'text-white font-bold' : 'text')}>Nodes</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col w-full min-h-200 h-200 p-8'>

                </div>
            </div>
        </div>
    )
});

export default PageHome;