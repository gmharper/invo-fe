const common = 'pointer-events-none select-none ';

const bodyStyling = 'flex flex-row darker rounded-md p-1 space-x-1 ring-1 ring-zinc-800 ';
const colStyling = 'flex flex-col w-full h-full space-y-1 ';
const entryStyling = 'flex flex-row w-full h-5 pl-2 rounded-sm items-center cursor-pointer pointer-events-auto hover:bg-zinc-600 ';
const pStyling = 'flex w-full h-full whitest text-xs items-center px-1 ' +common;
const hintStyling = 'flex text-right h-full gray text-xs items-center px-1 ' +common;

const selectedStyling = (option:string, selectedOption:string):string => {
    return entryStyling +(option===selectedOption? 'bg-blue-400 ' : 'hover:bg-zinc-600 ');
};

export {
    bodyStyling,
    colStyling,
    entryStyling,
    selectedStyling,
    pStyling,
    hintStyling
};