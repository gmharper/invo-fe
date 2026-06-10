type HistoryProps = {
    history:Array<any>
}

function HistoryPanel({ history }:HistoryProps) {
    const HistoryCard = ({ historyObject={} }:{ historyObject:any }):React.JSX.Element => {
        console.log(historyObject)
        return (
            <div className='flex flex-row w-full h-6 bg-white rounded-md ring-1 ring-gray-500 items-center justify-left space-x-1 px-2'>
                <p className='flex gray text-xs'>{ historyObject.hasOwnProperty('date')? new Date(historyObject.date).toLocaleDateString() : 'b' }</p>
                <p className='flex-1 text-black text-xs text-left truncate'>{ historyObject.hasOwnProperty('body')? historyObject.body : '' }</p>
                <p className='flex gray text-xs'>{ historyObject.hasOwnProperty('modifier')? historyObject.modifier : '' }</p>
            </div>
        )
    }

    return (
        <div className='flex flex-col w-full h-full space-y-2 overflow-y-scroll'>
        { history.map((historyObject:any) => {
            console.log(historyObject)
            return <HistoryCard historyObject={historyObject}/> 
        }
        )}
        </div>
    )
}

export default HistoryPanel