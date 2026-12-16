import axios from "axios";
import root from "./apiRoot"

export async function getPrompt(input) {
  const res = await axios.post(`${root}/chat`, input)
    .then((response) => {
      return response
    })
    .catch((err) => {})

  return res;
};