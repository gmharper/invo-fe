import { z } from 'zod';

const UserInputSchema = z.object({
    id: z.string().optional(),
    username: z.string().optional(),
    name: z.string().optional(),
    email: z.email().optional(),
    password: z.string().optional(),
    phone: z.string().optional(),
    country: z.string().optional(),

    preferences: z.object({
        theme: z.enum(['dark', 'light']),
        keepLoggedIn: z.boolean(),
        sendEmailNotifications: z.boolean()
    }),

    inventories: z.set(z.string()),
    storage: z.set(z.string()),

    created_at: z.number().optional()
});
type UserInput = z.infer<typeof UserInputSchema>;

class User {
    id:string;
    username:string;
    name:string;
    email:string;
    password:string;
    phone:string;
    country:string;
    created_at:number;
    preferences:object;

    inventories:Set<string>;
    storage:Set<string>;

    constructor(userInput:UserInput) {
        const props = UserInputSchema.parse(userInput);

        this.id = props.id ?? crypto.randomUUID();
        this.username = props.username ?? 'user';
        this.name = props.name ?? 'User';
        this.email = props.email ?? "";
        this.password = props.password ?? "";
        this.phone = props.phone ?? "";
        this.country = props.country ?? "United Kingdom";
        this.created_at = props.created_at ?? Date.now();

        const defaultPreferences = {
            theme: 'light',
            keepLoggedIn: true,
            sendEmailNotifications: false
        };
        
        this.preferences = props.preferences ?? defaultPreferences;

        this.inventories = new Set([...props.inventories]) ?? new Set([]);
        this.storage = new Set([...props.storage]) ?? new Set([]);
    };
};

export default User;