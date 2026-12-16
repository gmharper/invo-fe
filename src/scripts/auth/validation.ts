import axios from "axios";
import root from "../api/apiRoot";

export async function checkUserExists(input:string) {
    return axios.get(root +`/auth/check-username?input=${input}`)
        .then((response) => {
            return response.data
        })
        .catch((err) => {

        })
};


export async function authenticate(input:string, password:string) {
    return axios.post(root +`/auth/login`, { input, password })
        .then((response) => {
            console.log(response.data)
            return response.data
        })
        .catch((err) => {

        })
}