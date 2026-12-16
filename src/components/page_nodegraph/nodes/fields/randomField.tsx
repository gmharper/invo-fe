import { memo, useRef, useState } from "react"
import { Z } from "@/tools";
import { useNodesStore } from "@/state"

import { fieldStyling } from "../style";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

function RandomField({ nodeId, inputType, idx, field, 
  hasInput=false }:{
    nodeId:string,
    inputType:number,
    idx:number,
    field:InputField|OutputField|undefined,
    hasInput?:boolean
}):React.JSX.Element {
  const ref = useRef<HTMLDivElement|null>(null);

  const [tempValue, setTempValue] = useState<number|null>(null);
  const displayValue = tempValue ?? field?.value ?? 0;

  const randomValue = Math.random() * 10;

  function getRandomValue() {

  };

  const [useClamp, setUseClamp] = useState<boolean>(false);
  const [min, setMin] = useState<number>(0);
  const [max, setMax] = useState<number>(1);

  return (
    <div className={fieldStyling}
      style={{
        pointerEvents: 'auto',
        zIndex: Z['node_components']
      }}
    >
      { hasInput? <></> :
        <>
          <div className='flex w-full h-full '
            ref={ref}
            style={{

            }}
          >
            <p className='flex w-full h-full white text-xs justify-center items-center'>{ randomValue }</p>
          </div>
        </>
      }
    </div>
  );
};

export default RandomField