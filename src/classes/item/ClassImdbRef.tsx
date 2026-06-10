import { Item, get_item_props } from './ClassItem';

class ImdbRef extends Item {
    imdb_ref: string = "";
    certificate: string;
    metascore: number;
    runtime: number;
    release_year: number;
    directors: Array<any>;
    writers: Array<any>;
    stars: Array<any>;

    constructor(props:any) {
        props.type = 'movie'
        super(get_item_props(props))
        this.imdb_ref = (props.hasOwnProperty('imdb_ref') && typeof(props.imdb_ref)==='string') ? props.imdb_ref : this.imdb_ref
        this.certificate = (props.hasOwnProperty('certificate') && typeof(props.certificate)==='string') ? props.certificate : ''
        this.metascore = (props.hasOwnProperty('metascore') && typeof(props.metascore)==='number') ? props.metascore : 0.0
        this.runtime = (props.hasOwnProperty('runtime') && typeof(props.runtime)==='number') ? props.runtime : 0.0
        this.release_year = (props.hasOwnProperty('release_year') && typeof(props.release_year)==='number') ? props.release_year : 1000
        this.directors = (props.hasOwnProperty('directors') && typeof(props.directors)==='object' && Array.isArray(props.directors)) ? props.directors : []
        this.writers = (props.hasOwnProperty('writers') && typeof(props.writers)==='object' && Array.isArray(props.writers)) ? props.writers : []
        this.stars = (props.hasOwnProperty('stars') && typeof(props.stars)==='object' && Array.isArray(props.stars)) ? props.stars : []
    };
};

export default ImdbRef;