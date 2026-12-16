import { memo, useCallback, useContext, useEffect, useRef, useState, type ComponentType, type Dispatch, type RefObject, type SetStateAction } from "react";
import { useLinksStore, type LinkingOutcome, type StoredLink } from '@/state/stores/nodeLinksStore'
import { Z } from "@/tools";

import { BlockToast, SingleLineToast } from "@/components/style/toast";
import { FloatingPortal } from "@floating-ui/react";

import { pStyling } from "./style";
import { useNodesStore, type StoredSocket } from "@/state";
import { CanvasContext } from "../nodegraphMain";
import { useDomStore } from "@/state/stores/domStore";

const socketColors:any = {
    'any': 'bg-white ring-[1px] ring-black ',
    'blank': 'bg-gray-500 ring-[1px] ring-black ',
    'string': 'bg-green-400 ring-[1px] ring-black ',
    'color': 'bg-yellow-400 ring-[1px] ring-black ',
    'number': 'bg-blue-300 ring-[1px] ring-black ',
    'vector': 'bg-blue-500 ring-[1px] ring-black ',
    'array': 'bg-purple-500 ring-[1px] ring-black '
};

const socketPositions:any = {
    'top-right':        '-right-[9px] ',
    'right':            '-right-[9px] ',
    'bottom-right':     '-right-[9px] ',
    'bottom-left':      '-left-[9px] ',
    'left':             '-left-[9px] ',
    'top-left':         '-left-[9px] '
}

interface content {
    open:boolean,
    msg:string
};

const { startLink, endLink, commitLink, socketOver, socketOut, deleteLink, hasLink, getLink } = useLinksStore.getState();
const { registerSocket } = useDomStore.getState();
const { setSocket } = useNodesStore.getState();

const Socket = memo(function Socket({ nodeId, idx, socketId, inputType=null, socketType, position='right', styling=' ', color='bg-black ' }:{
    nodeId:string,
    idx:number
    socketId:string,
    inputType:number|null,
    socketType:string,
    position?:'top-right'|'right'|'bottom-right'|'bottom-left'|'left'|'top-left',
    styling?:string,
    color?:string,
}):React.JSX.Element {
    const { rerender } = useContext(CanvasContext);

    const linking = useLinksStore(s => s.linking);

    const [error, setError] = useState<content|null>(null);
    const [toastOpen, setToastOpen] = useState<boolean>(false);

    const socketRef = useCallback((el:HTMLElement|null) => {
        registerSocket(socketId, el);
    }, [socketId, registerSocket]);

    const inputLink:string|null|undefined = useNodesStore(s => {
        if (inputType===1) return null;
        if (!s.nodes || !s.nodes.has(nodeId)) return null;
        const node = s.nodes.get(nodeId);

        if (!node || !node.inputs) return null;
        if (idx < 0 || idx >= node.inputs.length) return null;

        return node.inputs[idx].inputLink;
    });

    const socket:StoredSocket|null|undefined = useNodesStore(s => {
        if (!s.sockets || !s.sockets.has(socketId)) return null;

        const socket = s.sockets.get(socketId);

        if (!socket) return null;

        return socket;
    });

    const onSocketPointerDown = useCallback((e:any) => {
        if (inputType===0) {    // if input
            if (inputLink) {
                console.log('This input socket already has a link', socket?.inputLink)

                const link:StoredLink|undefined = useLinksStore.getState().links?.get(inputLink);
                deleteLink(inputLink);

                const socketFrom = link?.socketFrom;
                
                if (!socketFrom) return;

                queueMicrotask(() => {
                    if (socketId) startLink(nodeId, idx, socketFrom, inputType, socketType);
                });
            };
        } else if (inputType===1) {
            if (socketId) startLink(nodeId, idx, socketId, inputType, socketType)
        };
    }, [socketId, inputType, socketType, inputLink]);

    const onSocketPointerUp = useCallback((e:any) => {
        if (inputType===0) {
            if (inputLink) { 
                deleteLink(inputLink);
                setError({ open:true, msg: 'Input socket already has a link.'});
            };
            
            const commitProps:LinkingOutcome = commitLink();

            if (commitProps.outcome==='fail') {
                endLink();
                setError({ open:true, msg: commitProps.reason ?? '' });
            }

            else { 
                setError({ open:true, msg:"Link created successfully" }); 
            };
        } else if (inputType===1) {
            endLink();
        };
    }, [socketId, inputType, socketType, inputLink]);

    const stopLinking = useCallback(() => {
        endLink();
    }, [endLink]);

    useEffect(() => {
        const cancel = (e:any) => {
            if (e.key === "Escape") {
                useLinksStore.setState({ linking: false })
            };
        };

        if (linking) {
            window.addEventListener("pointerup", stopLinking)
            window.addEventListener("keydown", cancel)    
        };

        return (() => {
            window.removeEventListener("pointerup", stopLinking)
            window.removeEventListener("keydown", cancel)
        });
    }, [linking]);

    return (
        <>
            <div className={'socket flex w-[12px] h-[12px] rounded-full hover:ring-2 hover:ring-white focus:ring-green-500 cursor-pointer '
                +styling
                +(Object.keys(socketColors).includes(socketType)? socketColors[socketType] : 'bg-zinc-800 ')
                +(socketPositions[position])}
                style={{
                    position: 'absolute',
                    top: '50%',
                    translate: '0 -50%',
                    pointerEvents: 'auto',
                    zIndex: Z['socket']
                }}
                ref={socketRef}
                onPointerOver={(e:any) => { 
                    e.stopPropagation()
                    if (!socketId) return setError({ open:true, msg:'Socket has no uid' });
                    if (inputType === null) return setError({ open:true, msg:'No input type.'})

                    setToastOpen(true);
                    socketOver(nodeId, idx, socketId, inputType, socketType);
                }}
                onPointerOut={() => {
                    setToastOpen(false);
                    socketOut();
                }}
                onPointerDown={(e:any) => {
                    e.preventDefault();
                    e.stopPropagation();

                    if (inputType===null) return setError({ open:true, msg:'No input type.' });
                    onSocketPointerDown(e);
                }}
                onPointerUp={(e:any) => {
                    e.preventDefault();
                    e.stopPropagation();

                    onSocketPointerUp(e);
                }}
            />

            <div className={'absolute left-40 flex h-4 rounded-sm bg-zinc-700 ring-1 ring-zinc-600 px-2 overflow-hidden'}
                style={{
                    visibility: 'hidden'
                }}
            >
                <p className='white flex w-full h-full text-xs items-center truncate'>{ inputType +' | ' +socketType +' | ' +(socketId ?? 'null') }</p>
            </div>

            <SocketToast open={toastOpen} setOpen={setToastOpen} socket={socket}/>

            <FloatingPortal>
                <SingleLineToast content={error} setContent={setError} />
            </FloatingPortal>
        </>
    );
});


function SocketToast({ open, setOpen, socket, hasInput }:{
    open:boolean,
    setOpen:Dispatch<SetStateAction<boolean>>,
    socket:StoredSocket,
    hasInput?:boolean
}):React.JSX.Element {
    let rowStyle = 'flex flex-row ';
    let pStyle = 'white text-xs truncate ';

    return (
        <FloatingPortal>
            <BlockToast open={open} setOpen={setOpen} position={'right'}>
                <div className='w-40'>
                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-16 w-16'}>Socket id</p>
                        <div className='flex-1' />
                        <p className={pStyle}>{ socket?._id ?? '' }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-16 w-16'}>Node id</p>
                        <div className='flex-1' />
                        <p className={pStyle}>{ socket?.nodeId ?? '' }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-16 w-16'}>Input type</p>
                        <div className='flex-1' />
                        <p className={pStyle}>{ socket?.inputType===0 ? '0' : socket?.inputType===1 ? '1' : '' }</p>
                    </div>
                    
                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-16 w-16'}>Index</p>
                        <div className='flex-1' />
                        <p className={pStyle}>{ socket?.idx ?? '' }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-16 w-16'}>Socket type</p>
                        <div className='flex-1' />
                        <p className={pStyle}>{ socket?.socketType ?? '' }</p>
                    </div>

                    <div className={rowStyle}>
                        <p className={pStyle +'flex min-w-16 w-16'}>Link/s</p>
                        <div className='flex-1' />
                        <p className={pStyle}>{ socket?.inputType===0 ? socket?.inputLink : socket?.inputType===1 ? String(socket?.outputLinks) : '' }</p>
                    </div>
                </div>
            </BlockToast>
        </FloatingPortal>
    )
};

export default Socket;