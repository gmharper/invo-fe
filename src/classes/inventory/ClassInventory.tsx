import { z } from 'zod';
import { InventorySlot, SlotInputSchema } from '../ClassInventorySlot';

const validTypes:Array<string> = [
    'any', 'text', 'imageset', 'calendar',
    'watchlist', 'playlist', 'book', 'cookbook',
    'api', 'sql_database', 'sql_table', 'json', 'codebase',
    'text_train', 'image_train',
];

const HistoryEntrySchema = z.object({
    body: z.string(),
    date: z.number(),
    modifier: z.string()
});
type HistoryEntry = z.infer<typeof HistoryEntrySchema>;

const InventoryInputSchema = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    color: z.string().optional(),
    type: z.enum(validTypes).optional().default('any'),
    path: z.string().nullable().optional(),
    columns: z.number().min(3).max(16).default(6).optional(),
    slots: z.array(SlotInputSchema).optional(),
    reserve: z.array(SlotInputSchema).optional(),
    tags: z.set(z.string()).optional(),

    permissions: z.number().optional(),
    collaborators: z.set(z.string()).optional(),
    author: z.string().optional(),
    created_at: z.number().optional(),
    updated_at: z.number().optional(),

    history: z.array(HistoryEntrySchema).optional()
});
type InventoryInput = z.infer<typeof InventoryInputSchema>;

class Inventory {
    readonly id: string;
    name: string;
    color: string;
    type: string;
    path: string|null;
    columns: number;
    slots: Array<InventorySlot> = [];
    reserve: Array<InventorySlot> = [];
    tags: Set<string>;

    permissions: number; // 0: Private, 1: Public readonly, 2: Public edit collaborators, 3: Public edit anyone
    collaborators: Set<string>;
    readonly author: string;
    readonly created_at: number;
    updated_at: number;

    history: Array<HistoryEntry>;

    constructor(inventoryInput:any) {
        const props = InventoryInputSchema.parse(inventoryInput);

        this.id = props.id ?? crypto.randomUUID();
        this.type = props.type ?? 'any';
        this.name = props.name ?? 'New Inventory';
        this.color = props.color ?? 'white';
        this.path = props.path ?? '';
        this.columns = props.columns ?? 6;

        this.tags = props.tags ?? new Set();
        this.permissions = props.permissions ?? 0;
        this.collaborators = props.collaborators ?? new Set();
        this.author = props.author ?? '';
        this.created_at = props.created_at ?? Date.now();
        this.updated_at = props.updated_at ?? Date.now();

        this.history = props.history ?? [
            {   
                body: 'Inventory Created',
                date: Date.now(),
                modifier: props.author ?? ''
            }
        ];

        if (props.hasOwnProperty('slots')) {
            this.slots = [...props.slots]
        } else {
            let useSize:number = 0
            if (props.hasOwnProperty('size') && typeof(props.size==='number')) {
                useSize = props.size
            } else {
                useSize = 0
            }
    
            const newSlots:Array<InventorySlot> = []
    
            for (let i=0; i<useSize; i++) {
                var newSlot:InventorySlot = new InventorySlot({
                    idx:i,
                    tag:this.id +String(i),
                    item: ''
                })
    
                newSlots.push(newSlot)
                this.slots = newSlots
            };
        };
    };
    
    resetIndeces() {
        this.slots.map((slot:InventorySlot, i:number) => {
            slot.idx = i
            slot.tag = this.id +String(i)
        })
    };

    getSlots() {
        return this.slots
    };

    addSlot(item:string='') {
        this.slots.push(new InventorySlot({ idx: this.size(), tag: this.name +this.size(), item: item }))
        // if (this.reserve.length > this.size()) {
        //     this.slots.push(this.reserve[this.size()])
        // } else {
        //     this.slots.push(new InventorySlot({ idx: this.size(), tag: this.name +this.size(), item: item? item : new Item({}) }))
        //     this.reserve = [...this.slots]
        // }
    };

    removeSlot(index:number) {
        if (index < 0) return
        if (index > this.size()-1) return

        console.log('removed slot ', index)
        this.slots.splice(index, 1)
        this.resetIndeces()
    };

    removeLastSlot() {
        if (this.size() < 0) return
        if (this.size() === 1) {
            console.log("Cannot remove the last remaining slot from an inventory!")
            return
        } else if (this.size() > 1) {
            this.slots.pop()
        };   
    };

    clearSlot(index:number) {
        if (index < 0) return
        if (index > this.size()-1) return
        if (!this.slots[index] || !(this.slots[index] instanceof InventorySlot))

        this.slots[index].item = ''
    };

    size():number {
        return this.getSlots().length
    };

    rows(numberOfColumns:number) {
        return Math.ceil(this.size() / numberOfColumns)
    };
};

function capitalize(string:string) {
    if (string.length===0) return ''
    return string[0].toUpperCase() + string.slice(1)
};

function get_inventory_props(inventoryInput:InventoryInput) {
    const props = InventoryInputSchema.parse(inventoryInput);

    let id:string = crypto.randomUUID();
    let name:string = 'New Inventory';
    let color:string = 'white';
    let type:string = 'any';
    let columns:number = 6;

    switch(type) {
        case 'any':
            break;
        case 'api':
            id = 'new_api_inventory'
            name = 'New API Inventory'
            break;
        case 'json':
            id = 'new_json_inventory'
            name = 'New JSON Inventory'
            break;
        default:
            id = 'new_' +type
            name = 'New ' +capitalize(type)
            break;
    };

    const inventory_props = {
        'id': props.id ?? id,
        'name': props.name ?? name,
        'color': props.color ?? color,
        'type': props.type ?? type,
        'path': props.path ?? '',
        'columns': props.columns ?? columns,

        'tags': props.tags ?? new Set(),

        'permissions': props.permissions ?? 0,
        'collaborators': props.collaborators ?? new Set(),
        'author': props.author ?? '',
        'created_at': props.created_at ?? Date.now(),
        'updated_at': props.updated_at ?? Date.now(),

        'history': props.history ?? [
            {   
                body: 'Inventory Created',
                date: Date.now(),
                modifier: props.hasOwnProperty('author')? props.author : ''
            }
        ]
    };

    return inventory_props;
};


class Album extends Inventory {
    readonly itunes_ref:string;
    readonly spotify_ref:string;

    constructor(props:any) {
        super(get_inventory_props(props))
        this.itunes_ref = (props.hasOwnProperty('itunes_ref') && typeof(props.itunes_ref)==='string') ? props.itunes_ref : ''
        this.spotify_ref = (props.hasOwnProperty('spotify_ref') && typeof(props.spotify_ref)==='string') ? props.spotify_ref : ''
    };
};

export { Inventory, Album };