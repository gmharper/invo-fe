type CommentsProps = {
    comments:Array<any>
}

function CommentsPanel({ comments }:CommentsProps) {
    const CommentCard = (_commentObject:any) =>
        <div className='flex flex-col w-full h-16 bg-white rounded-md ring-1 ring-gray-500'>

        </div>

    return (
        <div className='flex flex-col w-full h-full space-y-2 overflow-y-scroll'>
        { comments.map((commentObject:any) =>
            <CommentCard commentObject={commentObject}/>
        )}
        </div>
    )
}

export default CommentsPanel