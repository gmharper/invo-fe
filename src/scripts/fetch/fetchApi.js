import axios from 'axios'

import { Item } from '../../classes'

function getId(data, item) {
    if (data && data.hasOwnProperty('id')) {
        return String(data.id)
    } else if (data && data.hasOwnProperty('index')) {
        return String(data.index)
    }

    if (item && item.hasOwnProperty('id')) return String(item.id)
    return 'id'
}

function getProperty(data, item, properties=[], isArray=false) {
    let foundProperty = properties.find((property) => { 
        return data.hasOwnProperty(property)
    }) 

    if (foundProperty) {
        if (typeof(data[foundProperty]==='object') && Array.isArray(data[foundProperty]) && data[foundProperty].length>0) {
            if (isArray) return String(data[foundProperty])
            else return String(data[foundProperty][0])
        } else {
            return String(data[foundProperty])
        } 
    } else {
        foundProperty = properties.find((property) => { (item && item.hasOwnProperty(property)) })
        if (foundProperty) return String(item[foundProperty])
    }

    return ''
}

const excludeKeys = [
    'id', 'index', 'name',
    'icon', 'image', 'primaryImage',
    'description', 'desc', 'summary', 'synopsis',
    'date_created', 'created_at', 'created', 'creation_date',
    'date_modified', 
    'tags'
]

function fetchApi(api, item) {
    return axios
    .get(api)
    .then((res) => {
        let Data = (res && res.hasOwnProperty('data') && typeof(res.data)==='object') ? res.data : {}
        
        const newApiItem = new Item({
            type: 'api',
            id: getId(Data, item),
            name: getProperty(Data, item, ['name']),
            path: item && item.hasOwnProperty('path')? item.path : '',
            icon: getProperty(Data, item, ['icon', 'image', 'primaryImage']),
            description: getProperty(Data, item, ['description', 'desc', 'summary', 'synopsis']),
            date_created: getProperty(Data, item, ['date_created', 'created_at', 'created', 'creation_date']),
            date_modified: getProperty(Data, item, ['date_modified']),
            tags: getProperty(Data, item, ['tags'], true)
        })

        const dataObject = {}
        Object.keys(Data).forEach((key) => {
            if (!(excludeKeys.includes(key))) {
                dataObject[key] = Data[key]
            }
        })

        newApiItem.json.push({ id: '', name: '', data: dataObject })

        return newApiItem
    })
}

export default fetchApi