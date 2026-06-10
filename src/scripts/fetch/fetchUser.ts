import { doc, getDoc } from 'firebase/firestore'
import { FIRESTORE_DB } from '../../../firebaseconfig'

function fetchUser(user:string) {
    if (!user) return
    if (!(typeof(user)==='string')) return
    if (user.length < 1) return

    return getDoc(doc(FIRESTORE_DB, "users", user))
    .then((docSnap) => {
        return docSnap.data()
    })
}


function fetchUsers(users:Array<string>) {
    if (!users) return
    if (!Array.isArray(users)) return
    if (users.length < 1) return

    return Promise.all(users.map((user:string) => {
        if (!user || user.length < 1) return 

        return getDoc(doc(FIRESTORE_DB, "users", user))
        .then((docSnap) => {
            return docSnap.data()
        })
    }))
}

export { fetchUser, fetchUsers }