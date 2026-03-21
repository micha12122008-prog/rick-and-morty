import axios from "axios";

export const instance = axios.create({
    baseURL: "http://63.181.203.37",
    headers: { "Content-Type": "application/json" }
});