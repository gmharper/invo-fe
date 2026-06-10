import { CodeBracketSquareIcon, DocumentIcon, PencilSquareIcon, PhotoIcon, TableCellsIcon, TicketIcon, VariableIcon, TagIcon } from "@heroicons/react/24/outline"

function getIconComponent(type:string='any', color:string='text-black '):React.JSX.Element {
    switch (type) {
        case 'any':
            return <p className={'flex w-full h-full text-md font-bold items-center justify-center leading-none ' +color}>~</p>
        case 'text':
            return <PencilSquareIcon className={'w-full h-full font-bold ' +color}  />
        case 'image':
            return <PhotoIcon className={'w-full h-full font-bold ' +color} />
        case 'imdb_ref':
            return <TicketIcon className={'w-full h-full font-bold ' +color} />
        case 'spotify_ref':
            return <></>
        case 'recipe':
            return <></>
        case 'function':
            return <VariableIcon className={'w-full h-full font-bold ' +color} />
        case 'react_component':
            return <CodeBracketSquareIcon className={'w-full h-full font-bold ' +color}  />
        case 'json_object':
            return <p className={'flex w-full h-full font-bold items-center justify-center leading-none ' +color}>{'{}'}</p>
        case 'sql_table':
            return <TableCellsIcon className={'w-full h-full font-bold ' +color} />
        case 'api':
            return <p className={'flex w-full h-full text-sm font-bold items-center justify-center leading-none ' +color}>api</p>
        case 'ticket':
            return <TagIcon className={'w-full h-full font-bold ' +color} />
        default:
            return <></>
    }
}

const itemTypes:any = {
    'any':                      { id: 'text', name: 'Any',
        iconComponent: getIconComponent('any', 'text-black '),
        iconComponentAlt: getIconComponent('any', 'white ')
    },
    'text':                     { id: 'text', name: 'Text', 
        iconComponent: getIconComponent('text', 'text-black '),
        iconComponentAlt: getIconComponent('text', 'text-white ')
    },

    'image':                    { id: 'image', name: 'Image', 
        iconComponent: getIconComponent('image', 'text-black '),
        iconComponentAlt: getIconComponent('image', 'text-white ')
    },

    'imdb_ref':                 { id: 'imdb_ref', name: 'Imdb Ref', 
        iconComponent: getIconComponent('imdb_ref', 'text-black '),
        iconComponentAlt: getIconComponent('imdb_ref', 'text-white ')
    },

    'spotify_ref':              { id: 'spotify_ref', name: 'Spotify Ref', 
        iconComponent: getIconComponent('spotify_ref', 'text-black '),
        iconComponentAlt: getIconComponent('spotify_ref', 'text-white ')
    },

    'recipe':                   { id: 'recipe', name: 'Recipe', 
        iconComponent: getIconComponent('recipe', 'text-black '),
        iconComponentAlt: getIconComponent('recipe', 'text-white ')
    },

    'function':                 { id: 'function', name: 'Function', 
        iconComponent: getIconComponent('function', 'text-black '),
        iconComponentAlt: getIconComponent('function', 'text-white ')
    },

    'react_component':          { id: 'react_component', name: 'React Component', 
        iconComponent: getIconComponent('react_component', 'text-black '),
        iconComponentAlt: getIconComponent('react_component', 'text-white ')
    },

    'json_object':                     { id: 'json_object', name: 'JSON Object', 
        iconComponent: getIconComponent('json_object', 'text-black '),
        iconComponentAlt: getIconComponent('json_object', 'white ')
    },

    'sql_table':                { id: 'sql_table', name: 'SQL Table',
        iconComponent: getIconComponent('sql_table', 'text-black '),
        iconComponentAlt: getIconComponent('sql_table', 'text-white ')
    },

    'api':                      { id: 'api', name: 'API',
        iconComponent: getIconComponent('api', 'text-black '),
        iconComponentAlt: getIconComponent('api', 'white ')
    },
    
    'ticket':                   { id: 'ticket', name: 'Ticket',
        iconComponent: getIconComponent('ticket', 'text-black '),
        iconComponentAlt: getIconComponent('ticket', 'text-white ')
    }
}

export default itemTypes