import { memo } from "react";
import { rowStyling } from "../style";

import { useNodesStore } from "../../../../../../state/nodesStore";
import { Z } from "@/tools";

import {
  StringField, NumberField, VectorField, ButtonField,
  BlankField
} from '.';

// COMPONENTS
import Socket from '../socket';
import type { InputField, OutputField } from "@/classes/ClassNode";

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
          <div className={'relative flex w-full h-full'}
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
                  <NumberField nodeId={nodeId} inputType={inputType} idx={idx} field={field} hasInput={hasInput} />

                  : field.type==='vector'?
                  <VectorField nodeId={nodeId} inputType={inputType} idx={idx} field={field} />

                  : field.type==='button'?
                  <ButtonField nodeId={nodeId} idx={idx} field={field} fn={fn}/>
                  : <></>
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