// USER
type User = {
    username:string, name:string, password:string, email:string, theme:string,
    inventories:Array<string>,
    profile:UserProfile, settings: UserSettings
}

type UserProfile = {

}

type UserSettings = {

}


// INVENTORY
type Inventory = {
    id: string,
    name: string,
    slots: Array<InventorySlot>
}

type InventorySlot = {
    index:number, row:number, column:number, tag:string, 
    item:string
} // the item property is a pointer that points to an item stored in the items Table in the database


type Item = {
    id:string, name:string, rarity:string, icon:string
}

export type { 
    User, UserProfile, UserSettings,
    Inventory, InventorySlot, Item 
}