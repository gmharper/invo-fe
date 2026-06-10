import { memo, useRef, useState } from "react"
import { Z } from "@/tools";
import { useNodesStore } from "@/state"

import { ArrowLeft, ArrowRight } from "@mui/icons-material";
import { fieldStyling } from "../style";
import type { InputField, OutputField } from "@/classes/ClassNode";

const { setValue, markDirty } = useNodesStore.getState();

function NumberField({ nodeId, inputType, idx, field,
  onValueChange=(nodeId, inputType, idx, value, vectorIdx?:number) => setValue(nodeId, inputType, idx, value), 
  hasInput=false }:{
    nodeId:string,
    inputType:number,
    idx:number,
    field:InputField|OutputField|undefined,
    onValueChange?:(id:string, inputType:number, idx:number, value:number, vectorIdx?:number) => void,
    hasInput?:boolean
}):React.JSX.Element {
  const ref = useRef<HTMLDivElement|null>(null);
  const startX = useRef(0);
  const startValue = useRef<number>(0);
  const dragging = useRef(false);

  const [tempValue, setTempValue] = useState<number|null>(null);
  const displayValue = tempValue ?? field?.value ?? 0;

  function onPointerDown(e:any) {
    dragging.current = true
    startX.current = e.clientX

    if (typeof(field?.value)!=='number') startValue.current = 0
    else startValue.current = field?.value

    ref.current?.setPointerCapture(e.pointerId)
  };

  function onPointerMove(e:any) {
    if (!dragging.current) return;

    const dx = e.clientX - startX.current;

    let delta = dx;

    if (e.shiftKey) delta *= 0.1      // fine control
    if (e.ctrlKey) delta = Math.round(delta); // snapping

    const next:number = startValue.current + delta;
    setTempValue(next);
  };

  function onPointerUp(e:any) {
    dragging.current = false
    ref.current?.releasePointerCapture(e.pointerId)

    if (tempValue !== null && tempValue !== startValue.current) {
      markDirty(nodeId);
      onValueChange(nodeId, inputType, idx, tempValue); 
    };

    setTempValue(null);
  };

  function decrementValue() {
    if (!field || !field.hasOwnProperty('value')) return;
    if (field.value===null || !(typeof(field.value)==='number')) return;

    let newValue = field?.value===null? -1 : field.value -1;

    onValueChange(nodeId, inputType, idx, newValue);

    setTempValue(null);
  };

  function incrementValue() {
    if (!field || !field.hasOwnProperty('value')) return;
    if (field.value===null || !(typeof(field.value)==='number')) return;

    let newValue = field?.value===null? 1 : field.value +1;

    onValueChange(nodeId, inputType, idx, newValue);

    setTempValue(null);
  };

  return (
    <div className={fieldStyling}
      style={{
        pointerEvents: 'auto',
        zIndex: Z['node_components']
      }}
    >
      { hasInput? <></> :
        <>
          <div className='flex w-4 h-full bg-zinc-900 items-center justify-center cursor-pointer'
            onPointerDown={(e:any) => {
              e.preventDefault();
              e.stopPropagation();
              decrementValue();
            }}
          >
            <ArrowLeft className='p-[1px]'/>
          </div>

          <div className='flex w-full h-full '
            ref={ref}
            onPointerDown={(e:any) => { 
              e.preventDefault()
              e.stopPropagation()
              onPointerDown(e)
            }}
            onPointerMove={(e:any) => { 
              e.preventDefault()
              e.stopPropagation()
              onPointerMove(e)
            }}
            onPointerUp={(e:any) => { 
              e.preventDefault()
              e.stopPropagation()
              onPointerUp(e)
            }}
            style={{
              cursor: "ew-resize",
            }}
          >
            <p className='flex w-full h-full white text-xs justify-center items-center'>{ (typeof(displayValue)==='number')? String(displayValue.toFixed(2)) : String(displayValue) }</p>
          </div>

          <div className='flex w-4 h-full bg-zinc-900 items-center justify-center cursor-pointer'
            onPointerDown={(e:any) => {
              e.preventDefault();
              e.stopPropagation();
              incrementValue();
            }}
          >
            <ArrowRight className='flex w-full h-full'/>
          </div>
        
        </>
      }
    </div>
  );
};

export default NumberField