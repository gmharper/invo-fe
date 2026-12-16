import { memo, useState } from "react";
import { useNavigate } from "react-router";

import { useUIStore, useMenusStore, type Entry } from "@/state";
const { setProperty } = useUIStore.getState();
const { openMenu } = useMenusStore.getState();

// COMPONENTS
import { Expander, EntryOptions, entryStyling, subEntryStyling, pStyling, iconStyling } from ".";

const WorkflowEntry = memo(function WorkflowEntry({ id, idx, workflow, entries, entryWidths, isSelected }:{ 
    id:string, 
    idx:number, 
    workflow:any, 
    entries:Array<Entry>,
    entryWidths:Array<number>,
    isSelected:boolean
}) {
    const navigate = useNavigate();

    const [expanded, setExpanded] = useState<boolean>(false);
    const onExpand = () => {
        setExpanded(!expanded);
    };

    return (
        <div className={entryStyling(isSelected, idx)}
            key={'items_' +id}
            onClick={() => {
                const newSelected = useUIStore.getState().pageWorkflowsProps?.selected;
                if (!newSelected) return
                
                if (isSelected) {
                    if (!newSelected.has(id)) return;
                    newSelected.delete(id);
                    setProperty('pageWorkflowsProps', { selected: newSelected });
                    return;
                } else {
                    newSelected.add(id);
                    setProperty('pageWorkflowsProps', { selected: newSelected });
                };
            }}
        >
            <Expander expanded={expanded} onExpand={onExpand}/>
            {
                entries.map((entry:Entry) => {
                    const width:number = entryWidths[idx] ?? 16;

                    switch (entry.id) {
                        case "name":
                            return (
                                <div className={subEntryStyling}
                                    style={{ width:'100%', minWidth:width }}
                                    onContextMenu={(e:any) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        openMenu('workflowOptions', { open:true, el:e.currentTarget, props:{ id, idx} });
                                    }}
                                >
                                    <p className={pStyling +'hover:underline cursor-pointer'}
                                        onClick={(e:any) => {
                                            e.stopPropagation();
                                            setProperty('pageNodegraphProps', { selectedWorkflow:id });
                                            navigate(`/nodegraph`);
                                        }}
                                    >
                                        { workflow.name }
                                    </p>
                                </div>
                            )
                        case "description":
                            return (
                                <div className={subEntryStyling}
                                    style={{ width, minWidth:width }}
                                >
                                    <p className={pStyling}>{ workflow.description }</p>
                                </div>
                            )
                        case "nodes":
                            return (
                                <div className={subEntryStyling}
                                    style={{ width, minWidth:width }}
                                >
                                    <p className={pStyling}>{ }</p>
                                </div>
                            )
                        case "author":
                            return (
                                <div className={subEntryStyling}
                                    style={{ width, minWidth:width }}
                                >
                                    <p className={pStyling}></p>
                                </div>
                            )
                        case 'created_at':
                            return <p className={'text flex h-full text-xs px-1 items-center '} style={{ width, minWidth:width }}>{ workflow.created_at }</p>
                        case 'options':
                            return <EntryOptions width={width}
                                onOpenMenu={(e:any) => { openMenu('workflowOptions', { open:true, el:e.currentTarget, props:{ id:workflow._id }}); }}
                            />
                    }

                    return <></>
                })
            }
        </div>
    )
});

export default WorkflowEntry;