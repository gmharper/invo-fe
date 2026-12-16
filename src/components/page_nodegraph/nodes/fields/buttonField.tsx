import { memo } from "react";
import { Z } from "@/tools";

import { buttonStyling } from "../style";
import type { InputField, OutputField } from "@/schema/workflow/nodeSchema";

const ButtonField = memo(function ButtonField({ nodeId, idx, field, fn=()=>{} }:{
  nodeId:string,
  idx:number,
  field:InputField|OutputField|undefined,
  fn?:Function
}) {

  return (
    <div className={buttonStyling}
      style={{
        pointerEvents: 'auto',
        zIndex: Z['node_components']
      }}
      onClick={(e:any) => {
        e.preventDefault()
        e.stopPropagation()

        fn(nodeId, idx, field?.value)
      }}
    >
    </div>
  )
});

export default ButtonField;