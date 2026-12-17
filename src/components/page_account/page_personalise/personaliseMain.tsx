import { memo } from "react";

import { ArrowDropDown } from "@mui/icons-material";

import { useUIStore } from "@/state";
const { setTheme } = useUIStore.getState();

const PagePersonaliseMain = memo(function PagePersonaliseMain() {
    const ThemeCard = ({ theme }:{ theme:string }) => {
        return (
            <div className={'flex w-full h-60 rounded-md ring-1 ring-zinc-500 cursor-pointer ' +(theme==='light'? 'bg-white' : 'bg-black')}
                onClick={() => { setTheme({ type:theme }) }}
            >

            </div>
        )
    };

    const RatingEntry = ({ rating, name }:{ rating:string, name:string }) => {
        const ratingColor:string|null = useUIStore(s => { 
            if (!rating || !s.theme || !s.theme.ratings || !s.theme.ratings.hasOwnProperty(rating)) return null;

            // @ts-ignore
            const color = s.theme.ratings[rating];
            if (!color) return null;

            return color;
        });

        return (
            <div className='flex flex-row '>
                <p className='text text-sm'>{ name }</p>

                <div className='flex-1' />

                <input className='input flex w-32 h-full cursor-pointer'
                    type='color'
                    value={ratingColor ?? "transparent"}
                    onChange={() => {

                    }}
                />
            </div>
        )
    };

    return (
        <div className='flex flex-col w-full h-full space-y-2'>
            <h2 className='text-left font-bold'>Theme</h2>

            <div className='flex flex-row w-40 h-8 rounded-sm bg-zinc-500 items-center'>
                <p className='text text-sm select-none px-2'>Sync with system</p>
                <div className='flex-1' />
                <ArrowDropDown className='flex h-full' />
            </div>

            <div className='divider my-2' />

            <h3 className='text-left font-bold'>Default Theme</h3>
            <div className='flex flex-row space-x-3'>
                <ThemeCard theme={'light'} />

                <ThemeCard theme={'dark'} />
            </div>

            <div className='divider my-2'/>

            <h3 className='text-left font-bold'>Number values</h3>
            <RatingEntry rating='very_high' name='Very High' />
            <RatingEntry rating='high' name='High' />
            <RatingEntry rating='medium' name='Medium' />
            <RatingEntry rating='low' name='Low' />
        </div>
    )
});

export default PagePersonaliseMain;