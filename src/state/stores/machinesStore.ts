import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';

import { StoredMachineSchema, type StoredMachine } from '@/schema/machine/machineSchema';
export { StoredMachineSchema, type StoredMachine};
import { machineCreated, machineUpdatedDebounced, machineDeleted } from '../signals';

type MachinesState = {
    hydrated:boolean,

    machines:Map<string, any>,
    machineIds:Set<string>,

    addMachine: (id:string, machine:any|null) => void,
    deleteMachine: (id:string) => void,
    setMachine: (id:string, value:any) => void,

    hydrateFromData: (data:any) => void,
    reset: () => void
};

const initialState = {
    machines: new Map(),
    machineIds: new Set([])
};

export const useMachinesStore = create<MachinesState>() (
    subscribeWithSelector(
        (set, get) => ({
            ...initialState,
            hydrated: false,

            addMachine: (id, machine) => { 
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.machines);
                    const ids = new Set(s.machineIds);

                    var newMachine = StoredMachineSchema.parse(machine);
                    if (!newMachine) return s;

                    next.set(id, newMachine);
                    ids.add(id);

                    machineCreated.emit(id, machine);

                    return { machines:next, machineIds:ids };
                })
            },

            deleteMachine: (id) => {
                set(s => {
                    if (!id) return s;

                    const next = new Map(s.machines);
                    const ids = new Set(s.machineIds);

                    next.delete(id);
                    ids.delete(id);

                    machineDeleted.emit(id, null)

                    return { machines:next, machineIds:ids };
                })
            },

            setMachine: (id, value) => {
                set(s => {
                    if (!id || !value || !s.machines.has(id)) return s;

                    const next = new Map(s.machines);

                    const machine = next.get(id);
                    if (!machine) return s;

                    next.set(id, { ...machine, ...value });

                    machineUpdatedDebounced.emit(id, value);

                    return { machines:next };
                })
            },

            getMachines: () => { return get().machines },

            hydrateFromData: (data) => set({
                machines: new Map(data.machines) ?? new Map(),
                machineIds: new Set(data.machineIds) ?? new Set(),

                hydrated: true
            }),

            reset: () => {
                set(initialState);
            }
        })
    )
)