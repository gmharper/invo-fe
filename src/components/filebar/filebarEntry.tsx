import { memo, useState } from "react";

const FilebarEntry = memo(function FilebarEntry({ id, icon, name, hint, isSelected=false, onSelect, onHover, onNameChange, onRightClick }:{ 
    id:string|number, 
    icon?:React.JSX.Element, 
    name:string, 
    hint?:string,
    isSelected?:boolean, 
    onSelect?:(id:string|number) => void,
    onHover?:(id:string) => void,
    onNameChange?:(id:string|number, value:string) => void,
    onRightClick?:(e:any, id:string|number) => void
}) {
    const [editing, setEditing] = useState<boolean>(false);

    // useEffect(() => {
    //     const handleClickAway = (e:PointerEvent) => {
    //         setEditing(null);
    //     };

    //     const handleKeyDown = (e:KeyboardEvent) => {
    //         if (e.key === "Enter") {
    //             setEditing(null);
    //         }
    //         if (e.key === "Escape") {
    //             setEditing(null);
    //         }  
    //     };

    //     if (editing) { 
    //         window.addEventListener('pointerdown', handleClickAway);
    //         window.addEventListener('keydown', handleKeyDown);
    //     }
    //     else { 
    //         window.removeEventListener('pointerdown', handleClickAway);
    //         window.removeEventListener('keydown', handleKeyDown);
    //     }

    //     return (() => {
    //         window.removeEventListener('pointerdown', handleClickAway);
    //         window.removeEventListener('keydown', handleKeyDown);
    //     });
    // }, [editing]);

    return (
        <div className={'hovered flex flex-row w-full min-h-5 h-5 items-center rounded-sm cursor-pointer ' +(isSelected && 'selected')}
            onClick={() => { 
                if (onSelect) onSelect(id);
            }}
            onPointerOver={() => {
                if (onHover && (typeof(id)==="string")) onHover(id);
            }}
            onDoubleClick={(e:any) => {
                e.preventDefault();
                e.stopPropagation();
                setEditing(!editing);
            }}
            onContextMenu={(e:any) => {
                e.preventDefault();
                e.stopPropagation();
                if (onRightClick) onRightClick(e, id);
            }}
        >
        {
            icon && <div className='flex min-w-6 w-6 h-full items-center justify-center'>{ icon }</div>
        }
            {
                editing ? 
                <input className='text text-xs truncate select-none px-2'
                    value={name}
                    disabled={!editing}
                    onChange={() => {
                        
                    }}
                    //onDoubleClick={() => setEditing(!editing)}
                />
                :
                <p className='text text-xs truncate select-none px-2'>{ name }</p>
            }

            <div className='flex-1'/>

            <p className='hint text-xs truncate select-none px-2'>{ hint }</p>
        </div>
    )
});

export default FilebarEntry;