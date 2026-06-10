// IMPORTS
import { useContext, useState } from "react"
import { InventorySlot, Item, Image, ImdbRef, SpotifyRef, Ticket } from "../../../classes/"
import itemTypes from "../../../types/itemTypes"
import { AppContext } from "../../../App"

// SCRIPTS
import { fetchMovie, fetchApi } from '@/scripts/fetch'
import { getLastModified } from '@/scripts/utility'

// COMPONENTS
import { AnyPanel, 
    TextPanel, MoviePanel, SongPanel, ImagePanel, ApiPanel, TicketPanel, FunctionPanel,
    ItemTypesMenu, ItemOptionsMenu,
    NewItemPanel
} from "."

import HistoryPanel from "../../misc/historyPanel"
import CommentsPanel from "../../misc/commentsPanel"
import TabButton from "../../style/tabButton"

import { CustomPropsList, ListRow } from '../../style/'
import { Tooltip } from "react-tooltip"
import Checkbox from '@mui/material/Checkbox';

import { CheckCircle, RadioButtonUnchecked, Link } from "@mui/icons-material"
import { EllipsisHorizontalIcon, ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline"
import TagBar from "../../misc/tags/tagBar"
import { useInventoriesStore, useMenusStore, useUIStore } from "@/state"
import { useItemsStore } from "@/state/itemsStore"
import ButtonRound from "@/components/style/buttonRound"

const validItemProps:any = {
    'name':             { type: 'string' },
    'type':             { type: 'string' },
    'subtype':          { type: 'string' },
    'path':             { type: 'string' },
    'icon':             { type: 'string' },
    'description':      { type: 'string' },
    'body':             { type: 'string' },
    'completed':        { type: 'boolean' },
    'rating':           { type: 'number' },
    'date_modified':    { type: 'number' },
    'size':             { type: 'number' },
    'json':             { type: 'array' }, // array of objects with keys: id, name, data
    'tags':             { type: 'array' },
    'comments':         { type: 'array' },
    'history':          { type: 'array' },
    'custom_props':     { type: 'array' }, // array of strings
    // MOVIE
    'imdb_ref':         { type: 'string' },
    'certificate':      { type: 'string' },
    'metascore':        { type: 'number' },
    'runtime':          { type: 'number' },
    'release_year':     { type: 'number' },
    'directors':        { type: 'array' },
    'writers':          { type: 'array' },
    'stars':            { type: 'array' },
    // SONG
    'spotify_ref':      { type: 'string' },
    'itunes_ref':       { type: 'string' },
    // TICKET
    'assignee':         { type: 'string' },
    'date_due':         { type: 'number' },
    'permissions':      { type: 'number' }, // 0: private, 1: readonly, 2: edit_collaborators, 3: edit_anyone
    'progress':         { type: 'number' }, // 0: to_do, 1: in_progress, 2: completed, 3: closed
    'priority':         { type: 'number' }, // 0: lowest, 1: low, 2: medium, 3: high, 4: highest
    'subtasks':         { type: 'array' }
}

const tabs:any = {
    'details':          { name: 'Details' },
    'data':             { name: 'Data' },
    'comments':         { name: 'Comments' },
    'history':          { name: 'History' }
}

// TYPE DECLARATION
const { getItem } = useItemsStore.getState()
const { openItemOptionsMenu } = useMenusStore.getState()

function ItemPanel ({ inventoryId }:{
    inventoryId:string|null,
}):React.JSX.Element {
    const selectedSlotIdx:number|null = useUIStore(s => s.selectedSlotIdx);
    const selectedItem:string|null|undefined = useUIStore(s => s.selectedItem);

    const item:Item|undefined = getItem(selectedItem)

    const { loggedInUsername } = useContext(AppContext);

    const [selectedTab, setSelectedTab] = useState('details')

    const [newItemDialogVisible, setNewItemDialogVisible] = useState(false)
    const [newItemType, setNewItemType] = useState('')
    const [newItemName, setNewItemName] = useState('')

    const [itemLoading, setItemLoading] = useState(false)
    const [itemError, setItemError] = useState(null)

    const [typesMenuOpen, setTypesMenuOpen] = useState(false)
    const typesMenuAnchor:HTMLElement|null = document.getElementById('open_item_types_menu')

    const [optionsMenuOpen, setOptionsMenuOpen] = useState(false)
    const optionsMenuAnchor:HTMLElement|null = document.getElementById('open_item_options_menu')


    // For testing, delete later
    const [customProps, setCustomProps] = useState([
        { name: 'flippidy-floop', type: 'string' },
        { name: 'expelliarmus', type: 'string' },
        { name: 'baskin robbins rainbow sherbert', type: 'boolean' },
        { name: "sango n'tanjé hath returned" },
        { name: "the legend of guylian n'sungu n'dumbu" }
    ]);

    async function fetchItem(item:Item) {
        let newItem:any

        if (item) {
            if (item.hasOwnProperty('type')) {
                switch(item.type) {
                    case 'any':
                        break;
                    case 'text':
                        break;
                    case 'image':
                        return item
                    case 'movie':
                        if (newItem.hasOwnProperty('imdb_ref') && newItem.imdb_ref) {
                            return fetchMovie(newItem.imdb_ref, newItem)
                            .then((movie:ImdbRef) => {
                                return movie
                            })
                        }
                        break;
                    case 'song':
                        break;
                    case 'api':
                        if (newItem.hasOwnProperty('path') && newItem.path) {
                            return fetchApi(newItem.path, newItem)
                            .then((apiItem:Item) => {
                                return apiItem
                            })
                        }
                        break;
                    case 'ticket':
                        return item
                    default:
                        return item
                };
            }};

        return newItem
    }



    function createNewItem(item_id:string, item_name:string, type:string) {
        if (!item_id || !item_name || !type) return

        let newItem = { uid: item_id, name: item_name, type: type, author: loggedInUsername }

        //setStoredItem({ action_type: 'add_item', item: newItem })
        //setUserItems({ action_type: 'add_item', id: item_id, item: newItem})
        //setUserInventories({ action_type: 'set_slot', id: selectedInventory, index: selectedSlotIdx, item: item_id })
    }

    function pasteItemContents(item_id:string) {
        if (!item_id || !(typeof(item_id)==='string')) return

        //setStoredItem({ action_type: 'add_item', item: newItem })
        //setUserItems({ action_type: 'set_item', id: item_id, item: newItem })
    };

    function deleteItem() {

    };


    function handleSetCompleted(completion:boolean):void {
        //setStoredItem({ action_type: 'set_item', id: storedItem.uid, completed: completion })
        //setUserItems({ action_type: 'set_item', id: storedItem.uid, completed: completion })
    };

    function handleNameChange(text:string):void {
        //setStoredItem({ action_type: 'set_item', id: storedItem.uid, name: text })
        //setUserItems({ action_type: 'set_item', id: storedItem.uid, name: text })
    };

    function _on_type_selected(type:string):void {
        setTypesMenuOpen(false)
        //setUserItems({ action_type: 'set_item', id: storedItem.uid, type: type })
    };

    function handleDescriptionChange(text:string):void {
        //setUserItems({ action_type: 'set_item', id: storedItem.uid, description: text})
    };

    function handlePathChange(text:string):void {
        //setUserItems({ action_type: 'set_item', id: storedItem.uid, path: text })
    };

    function handleTypesMenuClose() {
        setTypesMenuOpen(false)
    };

    function handleOptionsMenuClose() {
        setOptionsMenuOpen(false)
    };
    
    return (
        <div className='flex relative w-full h-full p-3 border-l-1 border-zinc-700'>
        { item?
        itemLoading? <p>Loading...</p>
            :
            <div className='flex flex-col w-full h-full space-y-1'>
                <div className='flex flex-row w-full h-7 min-h-7 space-x-1 items-center'>
                    { /* Slot Index */ }
                    {/* <div className='flex w-16 h-6 bg-white rounded-md px-1 items-center justify-center'
                        data-tooltip-id='slot_index_tooltip' data-tooltip-content='Slot index'
                    >
                        <p className='flex h-full text-black text-sm font-bold items-center justify-center'>{ selectedSlotIdx }</p>
                    </div> */}

                    { /* Completed */ }
                    { item?.hasOwnProperty('completed') && item.completed?
                    <CheckCircle className='cursor-pointer text-sky-400' 
                        onClick={() => { handleSetCompleted(item?.hasOwnProperty('completed')? !item.completed : false) }}
                        data-tooltip-id='completed_tooltip' data-tooltip-content='Completed'
                    />
                    : <RadioButtonUnchecked className='cursor-pointer' 
                        onClick={() => { handleSetCompleted(item?.hasOwnProperty('completed')? !item.completed : false) }}
                        data-tooltip-id='completed_tooltip' data-tooltip-content='Completed'
                    />
                    }

                    { /* Item Name */ }
                    <input className='flex flex-row w-full h-full bg-white rounded-md px-1 items-center text-black text-sm'
                        onChange={(e:any) => { handleNameChange(e.target.value) }} 
                        value={item?.name}
                        placeholder="enter a name..."
                    />

                    { /* Item Type */ }
                    <div className='flex flex-row w-16 h-full bg-white rounded-md px-1 items-center cursor-pointer'
                        onClick={() => { setTypesMenuOpen(true) }}
                        id='open_item_types_menu'
                    >
                        { item.hasOwnProperty('type') && Object.keys(itemTypes).includes(item?.type)? 
                            itemTypes[item?.type].iconComponent
                            : <></>
                        }
                        <div className='flex-1' />
                        { typesMenuOpen? <ChevronDownIcon className='flex w-4 h-4 text-black'/> : <ChevronRightIcon className='flex w-4 h-4 text-black'/> }
                    </div>

                    { /* Item Options Dropdown */ }
                    <ButtonRound 
                        handlePress={(e:any) => {
                            openItemOptionsMenu(e.currentTarget, 'toggle')
                        }}
                        icon={<EllipsisHorizontalIcon className='text-black font-bold' />}
                    />
                </div>

                { /* Tags */}
                <TagBar tags={item?.hasOwnProperty('tags')? item.tags : []} height='h-5'/>

                { /* TAB BAR */ }
                <div className='flex flex-row w-full h-8 px-2'>
                    <TabButton id={'details'} text={'Details'} selected={selectedTab} setSelected={setSelectedTab}/>
                    <TabButton id={'data'} text={'Data'} selected={selectedTab} setSelected={setSelectedTab}/>
                    <div className='flex-1' />
                    <TabButton id={'comments'} text={'Comments'} selected={selectedTab} setSelected={setSelectedTab}/>
                    <TabButton id={'history'} text={'History'} selected={selectedTab} setSelected={setSelectedTab}/>
                </div>

                <div className='divider mb-4 -mx-3'/>

                { (selectedTab==='details')?
                    <>
                        { /* PATH */ }
                        <ListRow text={'PATH'} children={[
                            <input className='flex w-full h-full bg-white rounded-md text-black text-sm truncate px-1'
                                type='url' 
                                value={item?.hasOwnProperty('path')? item.path : ''}
                                placeholder='enter a path...'
                                onChange={(e:any) => { handlePathChange(e.target.value) }}
                            />
                        ]} />

                        { /* ICON */ }
                        <ListRow text='ICON' height={(item?.icon)? 'h-64' : 'min-h-8'} children={[
                            <div className='flex flex-row w-full'>
                                <img src={ item?.icon? item.icon : null } className='max-h-64'/>

                                <div className='flex-1'/>

                                <button className='flex w-8 h-full bg-white items-center justify-center' 
                                    onClick={() => {}}
                                    data-tooltip-id='set_icon_url_tooltip' data-tooltip-content='Set Icon url'
                                >
                                    <Link className='flex text-black'/>
                                </button>
                            </div>
                        ]} />

                        { /* DESCRIPTION */ }
                        <ListRow text='DESCRIPTION' children={[]}/>
                        <textarea className='flex w-full min-h-16 h-18 max-h-60 text-black text-sm bg-white rounded-md p-1 align-top overflow-ellipsis'
                            value={item?.hasOwnProperty('description')? item.description : ''}
                            placeholder={'enter a description...'}
                            onChange={(e:any) => { handleDescriptionChange(e.target.value) }}
                        />

                        <div className='divider my-1 -mx-3'/>

                        {
                            item.type==='any' ? <AnyPanel item={item} />
                            : item.type==='text'? <TextPanel item={item} />
                            : item.type==='image'? <ImagePanel item={item} />
                            : item.type==='movie'? <MoviePanel item={item} />
                            : item.type==='song' ? <SongPanel item={item} />
                            : item.type==='api' ? <ApiPanel item={item} />
                            : item.type==='ticket' ? <TicketPanel item={item} />
                            : item.type==='function' ? <FunctionPanel item={item} />
                            : <></>
                        }

                        <div className='divider h-[1px] my-1 -mx-3'/>

                        <ListRow text='AUTHOR' children={[
                            <div className='flex w-full h-full bg-white rounded-md items-center px-1'>
                                <p className='truncate text-sm text-black'>{ item?.hasOwnProperty('author')? item?.author : '' }</p>
                            </div>
                        ]}/>

                        <ListRow text='DATE CREATED' children={[
                            <div className='flex w-full h-full bg-white rounded-md items-center px-1'>
                                <p className='truncate text-sm text-black'>{ item?.hasOwnProperty('date_created')? new Date(item?.date_created).toLocaleDateString() : '' }</p>
                            </div>
                        ]}/>

                    </>
                    : selectedTab==='data' ? <></>
                    : selectedTab==='comments' ? <CommentsPanel comments={[{}, {}, {}]} />
                    : selectedTab==='history' ? <HistoryPanel history={item?.history} />
                    : <></>
                }

                <div className='divider my-1 -mx-3'/>

                { /* CUSTOM PROPS */ }
                <ListRow text='CUSTOM PROPS' width='w-32 ' />
                <div className='flex flex-col w-full'>
                    <CustomPropsList listItems={customProps} setListItems={setCustomProps}/>
                </div>

                <div className='flex-1' />

                { /* LAST MODIFIED */ }
                <p className='flex w-full gray text-xs text-left'>
                    { item.hasOwnProperty('history') ? getLastModified(item?.history) : '' }
                </p>
            </div>
            : 
            <NewItemPanel createNewItem={createNewItem}/>
        }

            { /* MENUS */ }
            <ItemTypesMenu
                anchor={typesMenuAnchor}
                menuOpen={typesMenuOpen}
                handleClose={handleTypesMenuClose}
                selectType={_on_type_selected}
            />

            { /* Tooltips */ }
            <Tooltip id='slot_index_tooltip' place='bottom' />
            <Tooltip id='completed_tooltip' place='bottom' />
            <Tooltip id='set_icon_url_tooltip' place='bottom' />
        </div>
    )
}

export default ItemPanel