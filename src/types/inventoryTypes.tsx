import { useCallback, useMemo } from "react";

import { 
    BookOpenIcon, CameraIcon, FilmIcon, MusicalNoteIcon,
    CircleStackIcon, CodeBracketIcon, Squares2X2Icon, TableCellsIcon
} from "@heroicons/react/24/outline";

const GetIconComponent = (type:string='any', variant:string='normal'):React.JSX.Element => {
    let css=''
    switch (variant) {
        case 'normal':
            css = 'flex w-full min-h-6 max-h-6'
            break;
        case 'small':
            css = 'flex w-full min-h-4 max-h-4'
            break;
        case 'alt':
            css = 'flex text-black w-full min-h-6 max-h-6 '
            break;
        case 'alt_small':
            css = 'flex text-black w-full min-h-4 max-h-4 '
            break;
        default:
            css = 'flex w-full min-h-6 max-h-6'
            break;
    };

    switch (type) {
        case 'any':
            return <Squares2X2Icon className={css}/>
        case 'book':
            return <BookOpenIcon className={css}/>
        case 'imageset':
            return <CameraIcon className={css}/>
        case 'playlist':
            return <MusicalNoteIcon className={css}/>
        case 'watchlist':
            return <FilmIcon className={css}/>
        case 'sql_database':
            return <CircleStackIcon className={css}/>
        case 'sql_table':
            return <TableCellsIcon className={css}/>
        case 'api':
            return <Squares2X2Icon className={css}/>
        case 'json':
            return <Squares2X2Icon className={css}/>
        case 'codebase':
            return <CodeBracketIcon className={css}/>
        default:
            return <Squares2X2Icon className={css}/>
    };
};

const inventoryTypes:any = {
    'any':              { id: 'any', name: 'Any', 
        iconComponent: GetIconComponent('any', 'normal'), iconComponentAlt: GetIconComponent('any', 'alt'),
        iconComponentSmall: GetIconComponent('any', 'small'), iconComponentAltSmall: GetIconComponent('any', 'alt_small') },
    
    'book':             { id: 'book', name: 'Book', 
        iconComponent: GetIconComponent('book', 'normal'), iconComponentAlt: GetIconComponent('book', 'alt'),
        iconComponentSmall: GetIconComponent('book', 'small'), iconComponentAltSmall: GetIconComponent('book', 'alt_small') },
    
    'imageset':         { id: 'imageset', name: 'Imageset', 
        iconComponent: GetIconComponent('imageset', 'normal'), iconComponentAlt: GetIconComponent('imageset', 'alt'),
        iconComponentSmall: GetIconComponent('imageset', 'small'), iconComponentAltSmall: GetIconComponent('imageset', 'alt_small') },
    
    'playlist':         { id: 'playlist', name: 'Playlist', 
        iconComponent: GetIconComponent('playlist', 'normal'), iconComponentAlt: GetIconComponent('playlist', 'alt'),
        iconComponentSmall: GetIconComponent('playlist', 'small'), iconComponentAltSmall: GetIconComponent('playlist', 'alt_small')},
    
    'watchlist':        { id: 'watchlist', name: 'Watchlist', 
        iconComponent: GetIconComponent('watchlist', 'normal'), iconComponentAlt: GetIconComponent('watchlist', 'alt'),
        iconComponentSmall: GetIconComponent('watchlist', 'small'), iconComponentAltSmall: GetIconComponent('watchlist', 'alt_small') },
    
    'sql_database':     { id: 'sql_database', name: 'SQL Database',
        iconComponent: GetIconComponent('sql_database', 'normal'), iconComponentAlt: GetIconComponent('sql_database', 'alt'), 
        iconComponentSmall: GetIconComponent('sql_database', 'small'), iconComponentAltSmall: GetIconComponent('sql_database', 'alt_small') },
    
    'sql_table':        { id: 'sql_table', name: 'SQL Table', 
        iconComponent: GetIconComponent('sql_table', 'normal'), iconComponentAlt: GetIconComponent('sql_table', 'alt'),
        iconComponentSmall: GetIconComponent('sql_table', 'small'), iconComponentAltSmall: GetIconComponent('sql_table', 'alt_small') },
    
    'api':              { id: 'api', name: 'API', 
        iconComponent: GetIconComponent('api', 'normal'), iconComponentAlt: GetIconComponent('api', 'alt'),
        iconComponentSmall: GetIconComponent('api', 'small'), iconComponentAltSmall: GetIconComponent('api', 'alt_small') },
    
    'json':             { id: 'json', name: 'JSON',
        iconComponent: GetIconComponent('json', 'normal'), iconComponentAlt: GetIconComponent('json', 'alt'), 
        iconComponentSmall: GetIconComponent('json', 'small'), iconComponentAltSmall: GetIconComponent('json', 'alt_small') },
    
    'codebase':         { id: 'codebase', name: 'Codebase', 
        iconComponent: GetIconComponent('codebase', 'normal'), iconComponentAlt: GetIconComponent('codebase', 'alt'),
        iconComponentSmall: GetIconComponent('codebase', 'small'), iconComponentAltSmall: GetIconComponent('codebase', 'alt_small') }
};

export { inventoryTypes, GetIconComponent };