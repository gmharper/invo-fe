import { memo } from "react";
import { Z } from "@/tools";

import { useNodesStore } from "@/state";
import type { InputField, OutputField } from "@/classes/ClassNode";

const { setValue, markDirty } = useNodesStore.getState();

const StringField = memo(function StringField({ nodeId, inputType, idx, field, hasInput=true }:{
  nodeId:string,
  inputType:number,
  idx:number,
  field:InputField|OutputField|undefined,
  hasInput?:boolean
}):React.JSX.Element {

  return (
    <input className='input input_field flex w-full h-full white rounded-md text-sm px-2 cursor-text' 
        type='text' 
        style={{
          pointerEvents: 'auto',
          zIndex: Z['node_components']
        }}
        value={field?.value ?? ''}
        onPointerDown={(e:any) => {
          e.stopPropagation()
        }}
        onPointerOver={(e:any) => {
          e.stopPropagation()
        }}
        onChange={(e:any) => {
            e.preventDefault()
            e.stopPropagation()

            setValue(nodeId, inputType, idx, e.target.value)
            markDirty(nodeId)
        }}
    />
  )
});

export default StringField