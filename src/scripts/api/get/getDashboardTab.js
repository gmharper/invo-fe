import axios from "axios";

import root from "../apiRoot";

export async function getDashboardTabs(queries, setError, setLoading) {
    if (setError) setError(null);
    if (setLoading) setLoading(true);

    return axios.get(`${root}/dashboardTabs`, { params:queries })
        .then((response) => {
            return response;
        })
        .catch((err) => { 
            console.log(err)
        if (setError) {
            console.log(err)
            setError(err)
        }
        })
        .finally(() => { if (setLoading) setLoading(false) })
}


export async function getDashboardTab(_id, setError, setLoading) {
    if (!_id) return;

    if (setError) setError(null);
    if (setLoading) setLoading(true);

    return axios.get(`${root}/dashboardTabs/${_id}`)
        .then((response) => {
            return response;
        })
        .catch((err) => { if (setError) setError(err) })
        .finally(() => { if (setLoading) setLoading(false) })
}