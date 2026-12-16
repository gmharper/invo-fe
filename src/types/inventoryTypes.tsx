import { 
    BookOpenIcon, CameraIcon, FilmIcon, MusicalNoteIcon,
    CircleStackIcon, CodeBracketIcon, Squares2X2Icon, TableCellsIcon
} from "@heroicons/react/24/outline";

export const getIconComponent = (type:string='any', styling:string='icon flex w-7 h-7 items-center'):React.JSX.Element => {
    if (!type) return <div className={styling} />;

    switch (type) {
        case 'any':
            return <p className={styling}>~</p>
        case 'book':
            return <BookOpenIcon className={styling}/>
        case 'imageset':
            return <CameraIcon className={styling}/>
        case 'playlist':
            return <MusicalNoteIcon className={styling}/>
        case 'watchlist':
            return <FilmIcon className={styling}/>
        case 'database':
            return <CircleStackIcon className={styling}/>
        case 'api':
            return <Squares2X2Icon className={styling}/>
        case 'json':
            return <Squares2X2Icon className={styling}/>
        case 'codebase':
            return <CodeBracketIcon className={styling}/>
        default:
            return <Squares2X2Icon className={styling}/>
    };
};

export const inventoryTypes:any = {
    'any':              { id: 'any', name: 'Any', 
        icon: getIconComponent('any')
    },
    
    'book':             { id: 'book', name: 'Book', 
        icon: getIconComponent('book')
    },
    'imageset':         { id: 'imageset', name: 'Imageset', 
        icon: getIconComponent('imageset')
    },
    
    'playlist':         { id: 'playlist', name: 'Playlist', 
        icon: getIconComponent('playlist')
    },
    
    'watchlist':        { id: 'watchlist', name: 'Watchlist', 
        icon: getIconComponent('watchlist') 
    },
    
    'database':     { id: 'database', name: 'Database',
        icon: getIconComponent('sql_database')
    },
    
    'api':              { id: 'api', name: 'API', 
        icon: getIconComponent('api')
    },
    
    'json':             { id: 'json', name: 'JSON',
        icon: getIconComponent('json')
    },
    
    'codebase':         { id: 'codebase', name: 'Codebase', 
        icon: getIconComponent('codebase')
    }
};