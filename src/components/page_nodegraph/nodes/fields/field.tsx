import { memo } from "react";
import { Z } from "@/tools";

// COMPONENTS
import {
  StringField, NumberField, VectorField, ButtonField,
  BlankField
} from '.';
import Socket from '../socket';
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

// STATE
import { useNodesStore } from "@/state";

import { rowStyling } from "../style";

export const defaults:Record<string,any> = {
  'any': { name:'Any', value: null },
  'string': { name:'String', value: '' },
  'number': { name:'Number', value: 0 },
  'vector': { name:'Vector', value: [0, 0, 0] },
  'color': { name:'Color', value: '#000000' },
  'array': { name:'Array', value:[] },
  'json': { name:'Json', value:{} }
};

const Field = memo(function Field({ nodeId, idx, inputType, field, value=null, useSocket=true, fn }:{
  nodeId:string,
  idx:number,
  inputType:number,
  field:InputField|OutputField,
  value?:unknown|null
  useSocket?:boolean,
  fn?:Function
}):React.JSX.Element {
  const hasInput:boolean = useNodesStore(s => { 
    if (!s.nodes || !s.nodes.has(nodeId)) return false;

    const node = s.nodes.get(nodeId);
    if (!node || !node.hasOwnProperty('inputs') || !node.inputs) return false;

    if (idx < 0 || idx >= node.inputs.length) return false;

    return Boolean(s.nodes.get(nodeId)?.inputs[idx].inputNode)
  });

  if (!field) return <></>;

  return (
      <>
      { inputType===0? 
          <div className={'relative flex w-full min-h-6'}
            style={{
              zIndex: Z['node_components']
            }}
          >
              { 
                useSocket? 
                  <div className='flex h-full items-center'>
                    <Socket 
                      nodeId={nodeId} 
                      inputType={0} 
                      idx={idx} 
                      socketId={field.socket ?? ''} 
                      socketType={field.type ?? ''} 
                      position={'left'}
                    /> 
                  </div>
                  : <></> 
              }
              { 
                  field.type==='string'? 
                  <StringField nodeId={nodeId} inputType={inputType} idx={idx} field={field} onValueChange={() => {}} hasInput={hasInput} />
                  
                  : field.type==='number'? 
                  <NumberField nodeId={nodeId} inputType={inputType} idx={idx} value={field?.value ?? 0} hasInput={hasInput} />

                  : field.type==='vector'?
                  <VectorField nodeId={nodeId} inputType={inputType} idx={idx} value={field?.value ?? [0, 0, 0]} />

                  : field.type==='button'?
                  <ButtonField nodeId={nodeId} idx={idx} field={field} fn={fn}/>

                  : <BlankField nodeId={nodeId} inputType={inputType} field={field} />
              }           
          </div>
      : inputType===1? 
          <div className={'relative flex w-full h-full'}
              style={{
                zIndex: Z['node_components']
              }}
          >
              <BlankField nodeId={nodeId} inputType={inputType} field={field} />
              { 
                useSocket? 
                <div className='flex h-full items-center'>
                  <Socket 
                    nodeId={nodeId} 
                    inputType={1} 
                    idx={idx} 
                    socketId={field?.socket ?? ''} 
                    socketType={field?.type ?? ''} 
                    position={'right'}
                  /> 
                </div>
                : <></> 
              }
          </div>
      : <></>
      }
      </>
  )
});

export default Field;