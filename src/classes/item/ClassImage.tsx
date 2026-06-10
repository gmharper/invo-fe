import { Item, get_item_props } from "./ClassItem";

class Image extends Item {
    author:string;
    date_taken:number;
    program_name:string;
    date_acquired:number;
    copyright:string;

    width:number;
    height:number;
    bit_depth:number;
    compression:string;
    camera_maker:string;
    camera_mode:string;
    f_stop:string;
    exposure_time:number;
    iso_speed:number;

    ai_generated:boolean;
    model:string;
    vae:string;
    clip:string;
    positive_prompt:string;
    negative_prompt:string;

    constructor(props:any) {
        super(get_item_props(props))
        this.author = (props.hasOwnProperty('author') && typeof(props.author)==='string') ? props.author : ''
        this.date_taken = (props.hasOwnProperty('date_taken') && typeof(props.date_taken)==='number') ? props.date_taken : 0
        this.program_name = (props.hasOwnProperty('program_name') && typeof(props.program_name)==='string') ? props.program_name : ''
        this.date_acquired = (props.hasOwnProperty('date_acquired') && typeof(props.date_acquired)==='number') ? props.date_acquired : 0
        this.copyright = (props.hasOwnProperty('copyright') && typeof(props.copyright)==='string') ? props.copyright : ''
        this.width = (props.hasOwnProperty('width') && typeof(props.width)==='number') ? props.width : 0
        this.height = (props.hasOwnProperty('height') && typeof(props.height)==='number') ? props.height : 0
        this.bit_depth = (props.hasOwnProperty('bit_depth') && typeof(props.bit_depth)==='number') ? props.bit_depth : 32
        this.compression = (props.hasOwnProperty('compression') && typeof(props.compression)==='string') ? props.compression : ''
        this.camera_maker = (props.hasOwnProperty('camera_maker') && typeof(props.camera_maker)==='string') ? props.camera_maker : ''
        this.camera_mode = (props.hasOwnProperty('camera_mode') && typeof(props.camera_mode)==='string') ? props.camera_mode : ''
        this.f_stop = (props.hasOwnProperty('f_stop') && typeof(props.f_stop)==='string') ? props.f_stop : ''
        this.exposure_time = (props.hasOwnProperty('exposure_time') && typeof(props.exposure_time)==='number') ? props.exposure_time : 0
        this.iso_speed = (props.hasOwnProperty('iso_speed') && typeof(props.iso_speed)==='number') ? props.iso_speed : 0

        this.ai_generated = (props.hasOwnProperty('ai_generated') && typeof(props.ai_generated)==='boolean') ? props.ai_generated : false
        this.model = (props.hasOwnProperty('model') && typeof(props.model)==='string') ? props.model : ''
        this.vae = (props.hasOwnProperty('vae') && typeof(props.vae)==='string') ? props.vae : ''
        this.clip = (props.hasOwnProperty('clip') && typeof(props.clip)==='string') ? props.clip : ''
        this.positive_prompt = (props.hasOwnProperty('positive_prompt') && typeof(props.positive_prompt)==='string') ? props.positive_prompt : ''
        this.negative_prompt = (props.hasOwnProperty('negative_prompt') && typeof(props.negative_prompt)==='string') ? props.negative_prompt : ''
    };
};

export default Image;