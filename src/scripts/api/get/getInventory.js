import axios from "axios";

import root from "../apiRoot";

export async function getInventories(queries, setError, setLoading) {
    if (setError) setError(null);
    if (setLoading) setLoading(true);

    return axios.get(`${root}/inventories`, { params:queries })
        .then((response) => {
            return response;
        })
        .catch((err) => { if (setError) setError(err) })
        .finally(() => { if (setLoading) setLoading(false) })
};


export async function getInventory(_id, setError, setLoading) {
    if (!_id) return;

    if (setError) setError(null);
    if (setLoading) setLoading(true);

    return axios.get(`${root}/inventories/${_id}`)
        .then((response) => {
            return response;
        })
        .catch((err) => { if (setError) setError(err) })
        .finally(() => { if (setLoading) setLoading(false) })
};