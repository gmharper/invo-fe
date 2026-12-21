import { memo } from "react";

import { Menu } from "../../style/";
import { Check } from "@mui/icons-material";

// STATE
import { useUIStore } from "@/state";
const { setProperty } = useUIStore.getState();

const LanguagesModal = memo(function LanguagesModal({ menu }:{ menu:any }) {
    const selected = useUIStore(s => s.theme?.country);

    const languages:Record<string, any> = {
        'gb': { name:'English' },
        'fr': { name:'French' },
        'es': { name:'Spanish' },
        'pt': { name:'Portuguese' },
        'de': { name:'German' },
        'cn': { name:'Chinese' },
        'jp': { name:'Japanese' },
        'ru': { name:'Russian' }
    };

    const LanguageCard = ({ _id, language }:{ _id:string, language:any }) => {
        const iconString:string = `fi fi-${_id ?? 'gb'}`;

        return (
            <div className={'flex flex-row w-40 h-12 rounded-2xl space-x-2 px-2 items-center cursor-pointer ' +((selected===_id)? 'bg-[#19152b] ring-1 shadow-[0_6px_18px_rgba(147,51,234,0.35)]' : 'hover:bg-zinc-900')}
                style={{
                    "--tw-ring-color": (selected===_id) && '#595eac'
                }}
                onClick={() => {
                    const theme = useUIStore.getState().theme;
                    if (!theme) return;

                    setProperty('theme', { ...theme, country:_id });
                }}
            >
                <span className={iconString} 
                    style={{
                        fontSize: "24px",
                    }}
                />
                <div className='flex flex-col w-full h-full justify-center'>
                    <p className={'text-sm ' +((selected===_id) && 'font-bold')}>{ language.name }</p>
                    <p className='hint text text-xs'>{ _id.toUpperCase() }</p>
                </div>
                
                { selected===_id && <Check className='flex max-w-5 max-h-5 text-violet-600' /> }
            </div>
        )
    }

    return (
        <Menu id={'languages'} menu={menu} styling={'rounded-2xl ring-2 overflow-hidden'}>
            <div className='flex flex-col'>
                <div className='flex w-full h-12 bg-black border-b-1 border-zinc-800 items-center px-4'>
                    <p className='font-bold'>Select Language</p>
                </div>

                <div className='flex grid grid-cols-2 gap-1 p-2'>
                {
                    Object.entries(languages).map(([_id, language]:[_id:string, language:any]) => <LanguageCard _id={_id} language={language} />)
                }
                </div>
            </div>
        </Menu>
    );
});

export default LanguagesModal;