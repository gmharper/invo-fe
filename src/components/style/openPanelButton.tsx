import { Z } from "@/tools";

import { ChevronUpIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const baseStyling = 'flex bg-zinc-800 items-center cursor-pointer ';
const chevronStyling = 'flex w-full h-full items-center select-none ';

function OpenPanelButton({ open, setOpen, direction='horizontal', side='right', styling=' ' }:{
    open:boolean,
    setOpen:(open:boolean) => void,
    direction?:'horizontal'|'vertical',
    side?:'left'|'right'|'top'|'bottom',
    styling?:string
}) {
    return (
        <>
        { direction==='vertical' ?
            <div className={baseStyling +'w-8 h-3 ' +(side==='top'? 'rounded-t-md ' : 'rounded-b-md ') +styling}
                style={{
                    zIndex: Z['canvas_widgets']
                }}
                onClick={(e:any) => {
                    e.preventDefault();
                    e.stopPropagation();

                    setOpen(!open);
                }}
                onDoubleClick={(e) => { e.preventDefault(); }}
            >
                { side==='top' ?
                    open ? <ChevronDownIcon className={chevronStyling} /> 
                    : <ChevronUpIcon className={chevronStyling} />
                :
                    open ? <ChevronUpIcon className={chevronStyling} />
                    : <ChevronDownIcon className={chevronStyling} />
                }
            </div>
            :
            <div className={baseStyling +'w-3 h-8 ' +(side==='left'? 'rounded-r-md ' : 'rounded-l-md ') +styling}
                style={{
                    zIndex: Z['canvas_widgets']
                }}
                onClick={(e:any) => {
                    e.preventDefault();
                    e.stopPropagation();

                    setOpen(!open);
                }}
                onDoubleClick={(e) => { e.preventDefault(); }}
            >
                { side==='left' ?
                    open ? <ChevronLeftIcon className={chevronStyling} />
                    : <ChevronRightIcon className={chevronStyling} /> 
                :
                    open ? <ChevronRightIcon className={chevronStyling} />
                    : <ChevronLeftIcon className={chevronStyling} />
                }
            </div>
        }
        </>
    )
};

export default OpenPanelButton;