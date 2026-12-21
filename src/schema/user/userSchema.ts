import { z } from 'zod';
import { ObjectIdSchema } from '../z'

export const UserPreferencesSchema = z.object({
    theme: z.enum(['dark', 'light']).optional(),
    keepLoggedIn: z.boolean().optional(),
    sendEmailNotifications: z.boolean().optional(),
    showEmail: z.boolean().optional(),
    showPhone: z.boolean().optional(),
    showSocials: z.boolean().optional()
});
export type UserPreferences = z.infer<typeof UserPreferencesSchema>;

export const ProfileLinkSchema = z.object({
    type: z.string().optional(),
    id: z.string().optional()
});
export type ProfileLink = z.infer<typeof ProfileLinkSchema>;

export const DashboardTabSchema = z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    panels: z.array(z.string()).optional(),
    panelPositions: z.map(z.string(), z.object({ x:z.number(), y:z.number() })).optional()
})
export type DashboardTab = z.infer<typeof DashboardTabSchema>;

export const CustomViewsSchema = z.object({
    'collections': z.record(z.string(), z.set(z.string())),
    'inventories': z.record(z.string(), z.set(z.string())),
    'items': z.record(z.string(), z.set(z.string())),
    'machines': z.record(z.string(), z.set(z.string())),
    'workflows': z.record(z.string(), z.set(z.string())),
    'nodegroups': z.record(z.string(), z.set(z.string()))
});
export type CustomViews = z.infer<typeof CustomViewsSchema>;
export const defaultCustomViews = {
    'collections': {},
    'inventories': {},
    'items': {},
    'machines': {},
    'workflows': {},
    'nodegroups': {}
};

export const UserFavouritesSchema = z.object({
    'collections': z.set(ObjectIdSchema).optional(),
    'inventories': z.set(ObjectIdSchema).optional(),
    'items': z.set(ObjectIdSchema).optional(),
    'machines': z.set(ObjectIdSchema).optional(),
    'workflows': z.set(ObjectIdSchema).optional(),
    'nodegroups': z.set(ObjectIdSchema).optional()
});
export type UserFavourites = z.infer<typeof UserFavouritesSchema>;
export const defaultFavourites = {
    'collections': new Set([]),
    'inventories': new Set([]),
    'items': new Set([]),
    'machines': new Set([]),
    'workflows': new Set([]),
    'nodegroups': new Set([])
};

export const SavedUrlSchema = z.object({
    url: z.string().optional(),
    name: z.string().optional(),
    description: z.string().optional()
});
export type SavedUrl = z.infer<typeof SavedUrlSchema>;

export const StoredUserSchema = z.object({
    _id: ObjectIdSchema,
    username: z.string().optional(),
    name: z.string().optional(),
    description: z.string().nullable().optional(),
    icon: z.string().nullable().optional(),
    color1: z.string().nullable().optional(),
    color2: z.string().nullable().optional(),
    banner: z.string().nullable().optional(),
    email: z.email().nullable().optional(),
    phone: z.string().nullable().optional(),
    country: z.string().nullable().optional(),

    preferences: ObjectIdSchema.optional(),
    links: z.array(z.any()).optional(), // fix later
    savedUrls: z.map(z.string(), SavedUrlSchema).optional(), // fix later
    
    openFiles: z.map(z.string(), z.any()).optional(), // fix later
    dashboardTabs: z.set(ObjectIdSchema).optional(),
    customViews: CustomViewsSchema.optional(),
    
    collections: z.array(ObjectIdSchema).optional(),
    inventories: z.array(ObjectIdSchema).optional(),
    items: z.array(ObjectIdSchema).optional(),
    machines: z.array(ObjectIdSchema).optional(),
    workflows: z.array(ObjectIdSchema).optional(),
    nodegroups: z.array(ObjectIdSchema).optional(),
    
    favourites: UserFavouritesSchema.optional(),

    comments: z.array(ObjectIdSchema).optional(),
    history: ObjectIdSchema.optional(),
    createdAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional()
});
export type StoredUser = z.infer<typeof StoredUserSchema>;

export const defaultUser:StoredUser = {
    _id: '',
    username: '',
    name: '',
    description: null,
    icon: null,
    color1: null,
    color2: null,
    banner: null,
    email: null,
    phone: null,
    country: null,
    
    preferences: '',
    links: [],
    savedUrls: new Map(),
    openFiles: new Map(),
    dashboardTabs: new Set([]),

    customViews: defaultCustomViews,
    
    collections: [],
    inventories: [],
    items: [],
    machines: [],
    workflows: [],
    nodegroups: [],

    favourites: defaultFavourites,

    createdAt: new Date(),
    updatedAt: new Date()
};


export const formatUser = (user:any) => {
    const formattedUser:StoredUser = { ...defaultUser };

    formattedUser.favourites = { ...defaultFavourites };

    for (const key in user) {
        const typedKey = key as keyof StoredUser;
        
        if (formattedUser.hasOwnProperty(typedKey)) {
            switch (key) {
                case "favourites":
                    if (!user.hasOwnProperty("favourites")) break;

                    if (user["favourites"].hasOwnProperty("collections")) formattedUser["favourites"]["collections"] = new Set(user["favourites"]["collections"]);
                    if (user["favourites"].hasOwnProperty("inventories")) formattedUser["favourites"]["inventories"] = new Set(user["favourites"]["inventories"]);
                    if (user["favourites"].hasOwnProperty("items")) formattedUser["favourites"]["items"] = new Set(user["favourites"]["items"]);
                    if (user["favourites"].hasOwnProperty("machines")) formattedUser["favourites"]["machines"] = new Set(user["favourites"]["machines"]);
                    if (user["favourites"].hasOwnProperty("workflows")) formattedUser["favourites"]["workflows"] = new Set(user["favourites"]["workflows"]);
                    if (user["favourites"].hasOwnProperty("nodegroups")) formattedUser["favourites"]["nodegroups"] = new Set(user["favourites"]["nodegroups"]);

                    break;
                // transform Maps
                case "openFiles":
                case "savedUrls":
                    formattedUser[key] = new Map(user[key])
                    break;
                // transform Sets
                case "dashboardTabs":
                    formattedUser[key] = new Set(user[key])
                    break;
                default:
                    formattedUser[typedKey] = user[typedKey]
            }
        }
    };

    return formattedUser;
};