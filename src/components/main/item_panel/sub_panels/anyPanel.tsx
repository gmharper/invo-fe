function AnyPanel(props:any) {
    return(
        <>
            { /* body */ }
            <div className='flex h-32 w-full rounded-md bg-white'>
                <p className='text-black'>{ props? props.body? props.body : 'enter a body' : 'enter a body' }</p>
            </div>
            : <></>        
        </>
    )
}

export default AnyPanel