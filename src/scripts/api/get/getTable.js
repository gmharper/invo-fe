import axios from "axios";

import root from "../apiRoot";

export async function getTables(queries, setError, setLoading) {
    if (setError) setError(null);
    if (setLoading) setLoading(true);

    return axios.get(`${root}/tables`, { params:queries })
        .then((response) => {
            return response;
        })
        .catch((err) => { if (setError) setError(err) })
        .finally(() => { if (setLoading) setLoading(false) })
};


export async function getTable(_id, setError, setLoading) {
    if (!_id) return;

    if (setError) setError(null);
    if (setLoading) setLoading(true);

    return axios.get(root +`/tables/${_id}`)
        .then((response) => {
            return response.data.table;
        })
        .catch((err) => { if (setError) setError(err) })
        .finally(() => {
            if (setLoading) setLoading(false)
        });
};