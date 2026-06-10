import { Snackbar } from "@mui/material";
import Fade from '@mui/material/Fade';

import { Z } from "@/tools";
import type { Dispatch, SetStateAction } from "react";

interface content {
    open:boolean,
    msg:string
};

function SingleLineToast({ content, setContent, color='darker ' }:{
    content:content|null,
    setContent:Dispatch<SetStateAction<content|null>>,
    color?:string
}) {
    return (
        <Snackbar className='h-6 text-xs'
            style={{
                pointerEvents: 'none',
                zIndex: Z['toast']
            }}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            slots={{ transition: Fade }}
            open={content?.open ?? false}
            onClose={() => { setContent(null) }}
            autoHideDuration={2000}
            message={content?.msg ?? ''}
        >
            <div className={'flex h-8 rounded-md ring-1 ring-zinc-900 px-6 items-center justify-center ' +color}>
                <p className='text-xs whitest'>{ content? content.msg : '' }</p>
            </div>
        </Snackbar>
    )
};

function BlockToast({ open, setOpen, position='center', children=<></> }:{
    open:boolean,
    setOpen:Dispatch<SetStateAction<boolean>>,
    position?:'left'|'center'|'right',
    children?:React.JSX.Element
}) {
    return (
        <Snackbar
            style={{
                pointerEvents: 'none',
                zIndex: Z['toast']
            }}
            anchorOrigin={{ vertical: 'bottom', horizontal: position }}
            slots={{ transition: Fade }}
            open={open ?? false}
            onClose={() => { setOpen(false)}}
            autoHideDuration={null}
        >
            <div className={'darker flex rounded-md ring-1 ring-zinc-900 p-2 items-center justify-center '} >
                { children }
            </div>
        </Snackbar>
    )
};

export { SingleLineToast, BlockToast };