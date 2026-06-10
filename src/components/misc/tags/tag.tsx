type TagProps = {
    tag:any,
    onTagPressed:Function
}

function Tag({ tag, onTagPressed }:TagProps) {
    function getTagName(tag_id:string):string {
        tag_id.replace(/_-/, ' ')
        return tag_id.slice(0, 1).toUpperCase() + tag_id.slice(1)
    }

    return (
        <div className='min-w-8 h-4 bg-gray-300 rounded-sm items-center justify-center ring-1 ring-gray-400 px-1 cursor-pointer '
            onClick={() => { onTagPressed() }}
        >
            <p className='flex h-full text-xs items-center justify-center'>{ tag? tag.hasOwnProperty('name')? tag.name : tag.hasOwnProperty('id')? getTagName(tag.id) : '' : '' }</p>
        </div>
    )
}

export default Tag