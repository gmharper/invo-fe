import { DocumentIcon, CodeBracketSquareIcon, PencilSquareIcon, PhotoIcon, TableCellsIcon, TicketIcon, VariableIcon, TagIcon } from "@heroicons/react/24/outline";
import { Api, DataObject } from '@mui/icons-material';

export function getIconComponent(type:string='any', styling:string=''):React.JSX.Element {
    if (!type) return <div className={styling} />
    
    switch (type) {
        case 'any':
            return <p className={styling}>~</p>
        case 'text':
            return <PencilSquareIcon className={styling}  />
        case 'image':
            return <PhotoIcon className={styling} />
        case 'imdb_ref':
            return <TicketIcon className={styling} />
        case 'spotify_ref':
            return <></>
        case 'recipe':
            return <Api className={styling} />
        case 'function':
            return <VariableIcon className={styling} />
        case 'react_component':
            return <CodeBracketSquareIcon className={styling}  />
        case 'json':
            return <DataObject className={styling} />
        case 'table':
            return <TableCellsIcon className={styling} />
        case 'api':
            return <Api className={styling} />
        case 'ticket':
            return <TagIcon className={styling} />
        default:
            return <></>
    };
};

export const itemTypes:any = {
    'any':                      { id: 'text', name: 'Any', icon: getIconComponent('any') },
    'text':                     { id: 'text', name: 'Text', icon: getIconComponent('text') },
    'image':                    { id: 'image', name: 'Image', icon: getIconComponent('image') },
    'imdb_ref':                 { id: 'imdb_ref', name: 'Imdb Ref', icon: getIconComponent('imdb_ref') },
    'spotify_ref':              { id: 'spotify_ref', name: 'Spotify Ref', icon: getIconComponent('spotify_ref') },
    'recipe':                   { id: 'recipe', name: 'Recipe', icon: getIconComponent('recipe') },
    'function':                 { id: 'function', name: 'Function', icon: getIconComponent('function') },
    'react_component':          { id: 'react_component', name: 'React Component', icon: getIconComponent('react_component') },
    'json':                     { id: 'json_object', name: 'Json', icon: getIconComponent('json_object') },
    'table':                    { id: 'sql_table', name: 'Table', icon: getIconComponent('sql_table') },
    'api':                      { id: 'api', name: 'API', icon: getIconComponent('api') },
    'ticket':                   { id: 'ticket', name: 'Ticket', icon: getIconComponent('ticket') }
};