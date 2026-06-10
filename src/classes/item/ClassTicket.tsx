import { Item, get_item_props } from "./ClassItem";

// progress: 0: to-do, 1: in progress, 2: completed, 3: closed
// priority: 0: lowest, 1: low, 2: medium, 3: hard, 4: hardest
// difficulty: 0: easy, 1: medium, 2: hard

class Ticket extends Item {
    date_due:number;
    assignee:string;
    priority:number;
    difficulty:number;
    subtasks:Array<any>;

    constructor(props:any) {
        super(get_item_props(props))

        this.date_due = (props.hasOwnProperty('date_due') && typeof(props.date_due)==='number')? props.date_due : Date.now()
        this.assignee = (props.hasOwnProperty('assignee') && typeof(props.assignee)==='string')? props.assignee : ''
        this.priority = (props.hasOwnProperty('priority') && typeof(props.priority)==='number')? props.priority : 2
        this.difficulty = (props.hasOwnProperty('difficulty') && typeof(props.difficulty)==='number')? props.difficulty : 0
        this.subtasks = (props.hasOwnProperty('subtasks') && Array.isArray(props.subtasks))? props.subtasks : []
    };
};

export default Ticket;