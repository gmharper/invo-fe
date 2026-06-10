import { doc, getDoc } from 'firebase/firestore';
import { FIRESTORE_DB } from '../../../firebaseconfig'

function fetchInventories(inventories) {
    return Promise.all(inventories.map((inventory) => {
        return getDoc(doc(FIRESTORE_DB, "inventories", inventory))
        .then((docSnap) => {
            return docSnap.data()
        })
    }))
}

export default fetchInventories