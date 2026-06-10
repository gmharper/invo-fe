import Tag from "./tag"

type TagBarProps = {
    tags:Array<any>,
    height:string
}

function TagBar({ tags, height='h-5' }:TagBarProps) {
    function _on_tag_pressed(tag_id:string) {

    }

    return (
        <div className={'flex w-full space-x-2 ' +height}>
        { tags.map((tagObject:any, i:number) =>
            <Tag key={tagObject.hasOwnProperty('id')? tagObject.id : 'tag'+i}
                tag={tagObject} 
                onTagPressed={_on_tag_pressed}
            />
        )}
        </div>
    )
}

export default TagBar