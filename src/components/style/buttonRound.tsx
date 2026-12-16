import { memo } from "react";

const ButtonRound = memo(function ButtonRound({ icon=<></>, styling='', handlePress }:{
    icon?:React.JSX.Element
    styling?:string
    handlePress:Function
}):React.JSX.Element {
    return (
        <div className={'menu_button flex w-5 h-5 rounded-full p-[1px] bg-white ring-1 ring-zinc-400 hover:bg-blue-400 cursor-pointer select-none ' +styling}
            onClick={e => handlePress(e)}
        >
            { icon }
        </div>
    )
});

export default ButtonRound;