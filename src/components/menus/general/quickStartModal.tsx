import { memo, useState } from "react";

import { Menu } from "../../style/";
import { BookOpenIcon, Squares2X2Icon, StarIcon, WrenchIcon } from "@heroicons/react/24/outline";
import { ApiOutlined, BookOutlined, Category, DashboardOutlined, PolylineOutlined } from "@mui/icons-material";

// STATE
import { useMenusStore } from "@/state";
import { useNavigate } from "react-router";
const { closeAll } = useMenusStore.getState();

const QuickStartModal = memo(function QuickStartModal({ menu }:{ menu:any }) {
    const navigate = useNavigate();

    const [idxHover, setIdxHover] = useState<number|null>(null);

    const QuickStartCard = ({ idx, title, text, icon, color, onClick }:{ 
        idx:number,
        title?:string, 
        text?:string, 
        icon?:React.JSX.Element, 
        color?:string, 
        onClick?:() => void 
    }) => {

        return (
            <div className='flex flex-row w-full h-20 ring-2 rounded-3xl p-1 px-3 space-x-3 items-center cursor-pointer hover:bg-zinc-900 hover:shadow-lg'
                onClick={(e:any) => { if (onClick) onClick() }}
                onPointerEnter={() => { setIdxHover(idx)}}
                onPointerLeave={() => { setIdxHover(null) }}
            >
                <div className={'flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#332866] to-[#7e22ce] shadow-[0_6px_18px_rgba(147,51,234,0.35)] '
                    +((idx===idxHover) && 'scale-110')
                }>
                    { icon && icon }
                </div>

                <div className='flex flex-col'>
                    <p className='flex text text-sm font-bold'>{ title ?? "" }</p>
                    <p className='mt-1 text-[13px] leading-5 text-[#71717a]'>{ text ?? "" }</p>
                </div>
            </div>
        )
    };

    return (
        <Menu id={'quickStart'} menu={menu} styling={'rounded-2xl ring-2 ring-zinc-800'} isFloating>
            <div className='flex flex-col w-120 p-5 space-y-4'>
                <div className='flex flex-row w-full h-8'>
                    <div className='flex h-full ring-1 rounded-full px-6'>
                        <p className='flex w-full text text-lg font-bold items-center'>Quick Start Guide</p>
                    </div>

                    <div className='flex-1' />
                    <div className='flex w-8 h-8 ring-1 rounded-md cursor-pointer items-center justify-center'
                        onClick={() => { closeAll(); }}
                    >
                        <p>x</p>
                    </div>
                </div >

                <QuickStartCard idx={0}
                    title={"Customise my dashboard"} 
                    text={"Grab panels on the left hand side and drag them onto the large area to add new panels to your dashboard."}
                    color={'bg-blue-900'}
                    icon={<DashboardOutlined />}
                    onClick={() => { navigate("/dashboard") }}
                />

                <QuickStartCard idx={1}
                    title={"Create Inventory"} 
                    text={"Create a new inventory containing empty slots that can be filled with items."}
                    color={'bg-yellow-700'}
                    icon={<Squares2X2Icon className='flex w-6 h-6' />}
                    onClick={() => { navigate("/inventory") }}
                />

                <QuickStartCard idx={2}
                    title={"Generate data from AI Prompts"} 
                    text={"Fill items with tables and json objects created from OpenAI prompts."}
                    color={'bg-zinc-600'}
                    icon={<Category />}
                    onClick={() => { navigate("/item") }}
                />

                <QuickStartCard idx={3}
                    title={"Make Api Calls"} 
                    text={"Fill items with data received from api call responses."}
                    color={'bg-red-900'}
                    icon={<ApiOutlined />}
                    onClick={() => { navigate("/item") }}
                />

                <QuickStartCard idx={4}
                    title={"Create new workflow"}
                    text={"Manipulate data with powerful nodes and nodegroups in the invo nodegraph editor."}
                    color={'bg-green-900'}
                    icon={<PolylineOutlined />}
                    onClick={() => { navigate("/nodegraph") }}
                />

                <QuickStartCard idx={5}
                    title={"View your created items"}
                    text={"Browse all your inventories, items, workflows and more in the directory."}
                    color={'bg-zinc-700'}
                    icon={<BookOutlined />}
                    onClick={() => { navigate("/directory/inventories") }}
                />

                <QuickStartCard idx={6}
                    title={"Read the docs"}
                    text={"Read the documentation to see all that invo has to offer."}
                    icon={<BookOpenIcon className='w-6 h-6' />}
                    onClick={() => { navigate("/documentation") }}
                />
            </div>
        </Menu>
    )
});

export default QuickStartModal;