import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

const imageurl:string = 'https://imgcdn.stablediffusionweb.com/2024/4/30/1f2ee02a-3916-48da-8dfd-ca43053fca5f.jpg'

type ImageProps = {
    item:any
}

function ImagePanel({ item }:ImageProps) {
    async function getImageParams(url:string) {
        var req = new XMLHttpRequest
        req.open('HEAD', url, false)
        req.send()

        var header = req.getAllResponseHeaders()
        console.log(header)
    }

    return (
        <>
        {
            item && item.hasOwnProperty('path')?
            <>
                <button onClick={() => { getImageParams(imageurl)}}>Press this</button>
                <img src={imageurl} />
            </>
            : <></>
        }
        </>
    )
}

export default ImagePanel