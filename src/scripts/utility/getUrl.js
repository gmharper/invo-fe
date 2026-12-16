import axios from "axios"

function getUrl(url) {
    return axios
        .get(url)
        .then((response) => {
            return response
        })
};

export default getUrl;