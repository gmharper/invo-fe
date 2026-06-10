import { z } from 'zod';

const validTypes:Array<string> = [
    'any',
    'imdb_ref', 'spotify_ref',
    'text', 'link', 'json', 'sql_table',
    'function', 'react_component',
    'ticket', 'date',
    'api'
];

const CommentEntrySchema = z.object({

});

const HistoryEntrySchema = z.object({

});

const ItemInputSchema = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    path: z.string().nullable().optional(),
    tags: z.array(z.any()).optional(),
    icon: z.string().nullable().optional(),
    type: z.string().optional(),
    subtype: z.string().optional(),
    description: z.string().optional(),
    body: z.string().optional(),
    
    rating: z.number().optional(),
    comments: z.array(CommentEntrySchema).optional(),
    history: z.array(HistoryEntrySchema).optional(),

    progress: z.number().optional(),
    permissions: z.number().optional(),
    author: z.string().optional(),
    created_at: z.number().optional(),
    updated_at: z.number().optional(),
    size: z.number().optional(),

    json: z.object().optional(),
    custom_props: z.set(z.string()).optional()
});
type ItemInput = z.infer<typeof ItemInputSchema>

class Item {
    id: string;
    name: string;
    path: string|null;
    tags: Array<any>;
    icon: string|null;
    type: string;
    subtype: string;
    description: string;
    body: string;
    rating: number;
    comments: Array<any>;
    history: Array<any>;

    progress: number;
    permissions: number;
    readonly author: string;
    readonly created_at: number;
    updated_at: number;
    size: number;

    json: Array<any> = [];
    custom_props: Set<any>;

    getLastHistory():any {
        if (this.history.length > 0) {
            return this.history[this.history.length-1]
        } else return null
    };

    constructor(itemInput:any) {
        const props = ItemInputSchema.parse(itemInput);

        this.id = props.id ?? crypto.randomUUID();
        this.name = props.name ?? '';
        this.path = props.path ?? null;
        this.icon = props.icon ?? null;
        this.type = props.type ?? 'any';
        this.subtype = props.subtype ?? '';
        this.tags = props.tags ?? [];
        
        this.rating = props.rating ?? 0.0;
        this.description = props.description ?? '';
        this.body = props.body ?? '';

        this.progress = props.progress ?? 0;
        this.permissions = props.permissions ?? 0;
        this.author = props.author ?? '';
        this.created_at = props.created_at ?? Date.now();
        this.updated_at = props.updated_at ?? Date.now();
        this.size = props.size ?? 0;

        this.comments = (props.hasOwnProperty('comments') && Array.isArray(props.comments)) ? props.comments : [];
        this.history = (props.hasOwnProperty('history') && Array.isArray(props.history)) ? props.history : [{ 
            body: 'Item created', 
            date: Date.now(),
            modifier: props.hasOwnProperty('author')? props.author : ''
        }];
        this.custom_props = props.custom_props ?? new Set();
    };
};

function get_item_props(itemInput:any) {
    const props = ItemInputSchema.parse(itemInput);

    let id:string = crypto.randomUUID();
    let name = "New Item";
    let type = "text";

    if (props.hasOwnProperty('type') && typeof(props.type)==='string') {
        type = props.type

        switch(props.type) {
            case 'movie':
                id = 'new_movie'
                name = 'New Movie'
                break;
            case 'song':
                id = 'new_song'
                name = 'New Song'
                break;
        };
    };

    const item_props:any = {
        'id': props.id ?? id,
        'name': props.name ?? name,
        'path': props.path ?? null,
        'icon': props.icon ?? null,
        'type': type,
        'subtype': props.subtype ?? '',
        'rating': props.rating ?? 0.0,

        'description': props.description ?? '',
        'body': props.body ?? '',
        
        'tags': props.tags ?? [],
        'json': props.json ?? {},
        'custom_props': props.custom_props ?? new Set(),
        'comments': props.comments ?? [],
        'history': props.history ?? [{ 
            body: 'Item created', 
            date: Date.now(),
            modifier: props.hasOwnProperty('author')? props.author : ''
        }],

        'progress': props.progress ?? 0,
        'permissions': props.permissions ?? 0,
        
        'author': props.author ?? '',
        'created_at': props.created_at ?? Date.now(),
        'updated_at': props.updated_at ?? Date.now(),
        'size': props.size ?? 0
    };

    return item_props;
};




export { Item, get_item_props };
