

// INVENTORIES BAR
// clicking on an inventory bar button should select that inventory
    // inventory panel should be updated
    // UI Store should be updated

// clicking delete button should remove inventory from the bar & then select the next nearest inventory
    // then the inventory panel should be updated
    // & the UI Store should be updated
    // and call eventually made to server

// Only the inventory bar button that is changed should rerender
// making change to a single inventory in the store should only rerender that corresponding inventory bar button
// making change to inventories should not automatically cause rerenders if no relevant changes were actually made



// INVENTORY PANEL
// s.inventories is not a map or is an empty object:
// inventoryId not in s.inventories
// returned inventory is null|undefined:
    // panel should still show just in an empty state
    // an error prompt should show saying the inventory couldn't be found


// SLOTS
// if slot is null|undefined
// If slot is empty
// adding a new slot
// deleting a slot
// if slot is filled but item is null|undefined
// clicking on slot should update item panel
// clicking on empty slot should show empty item panel

// DRAG AND DROP
// starting drag on empty slot
// starting drag on filled slot and ending on filled slot
// starting drag on filled slot and ending on empty slot
// starting drag on filled slot and ending on non-slot area
// ghostSlot shows with selected Item
// selectedSlotIdx updates when selecting a slot


// NODES
// connected links should move when moving nodes
// links should delete when deleting connected nodes

// sockets should be automatically created with a uid when mounted
// socket uids should persist and not be recreated

// when a node is added its sockets should be registered
// when a node is deleted its sockets should be unregistered

// nodes, links and sockets should be added to the dom registry when created
// nodes, links and sockets should be removed from the dom registry when deleted


// LINKS
// shouldn't be able to create duplicate links
// can't connect to the same node
// can't connect to the same socket

// Creating a link should create a new dependency
// Removing a link should remove a dependency

// Linking should mark all connected upstream nodes as dirty if the source node is dirty
// Can't connect to an input that already has a connection

// links should persist after reload

// clicking on an input does nothing unless it has a link then it selects the link




// TABLES
// be able to move entire rows and columns around
// select box
// input fields
// delete cell contents
// formatting
// creating new rows and columns
// cut, copy and paste
// size
// fonts