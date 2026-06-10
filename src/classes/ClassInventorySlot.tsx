import { z } from 'zod';

export const SlotInputSchema = z.object({
    id: z.string().optional(),
    idx: z.number().gt(-1).nullable().optional(),
    tag: z.string().optional(),
    item: z.string().optional()
});
type SlotInput = z.infer<typeof SlotInputSchema>;

export class InventorySlot {
    readonly id:string
    idx: number|null
    tag: string|null
    item: string|null

    constructor(slotInput:SlotInput) {
        const props = SlotInputSchema.parse(slotInput);

        this.id = props.id ?? crypto.randomUUID();
        this.idx = props.idx ?? null;
        this.tag = props.tag ?? null;
        this.item = props.item ?? null;
    };

    getItem():string|null {
        return this.item
    };

    setItem(item:string):void {
        this.item = item;
    };

    clear():void {
        this.item = '';
    };
};