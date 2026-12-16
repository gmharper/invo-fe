import axios from "axios";
import root from "../apiRoot";

export async function getUsers(queries, setLoading, setError) {
    setLoading(true);
    setError(null);

    return axios
        .get(`${root}/users`, { params:queries })
        .then((response) => {
            return response
        })
        .catch((err) => { if (setError) setError(err) })
        .finally(() => { if (setLoading) setLoading(false) })
};


export async function getUser(_id, setLoading, setError) {
    if (!_id) return null;

    if (setLoading) setLoading(true);
    if (setError) setError(null);

    return axios.get(`${root}/users/${_id}`)
        .then((response) => {
            return response;
        })
        .catch((err) => { if (setError) setError(err) })
        .finally(() => { if (setLoading) setLoading(false) })
};