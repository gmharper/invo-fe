import { memo } from "react";
import { Z } from "@/tools";

import { useNodesStore } from "@/state";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

const { setValue, markDirty } = useNodesStore.getState();

const ColorField = memo(function ColorField({ nodeId, inputType, idx, value, hasInput=true }:{
  nodeId:string,
  inputType:number,
  idx:number,
  value:string,
  hasInput?:boolean
}):React.JSX.Element {
  return (
    <input className='input input_field flex w-full min-h-8 white rounded-md text-sm px-2 cursor-text' 
        type='color'
        style={{
          pointerEvents: 'auto',
          zIndex: Z['node_components']
        }}
        value={value ?? ''}
        onPointerDown={(e:any) => {
          e.stopPropagation()
        }}
        onPointerOver={(e:any) => {
          e.stopPropagation()
        }}
        onChange={(e:any) => {
            e.preventDefault()
            e.stopPropagation()

            setValue(nodeId, inputType, idx, e.target.value);
            markDirty(nodeId);
        }}
    />
  )
});

export default ColorField