import { Item, get_item_props } from "./ClassItem";

class SpotifyRef extends Item {
    itunes_ref:string = "";
    spotify_ref:string = "";

    constructor(props:any) {
        super(get_item_props(props))
        this.itunes_ref = (props.hasOwnProperty('itunes_ref') && typeof(props.itunes_ref)==='string') ? props.itunes_ref : this.itunes_ref
        this.spotify_ref = (props.hasOwnProperty('spotify_ref') && typeof(props.spotify_ref)==='string') ? props.spotify_ref : this.spotify_ref
    };
};

export default SpotifyRef;