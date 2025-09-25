import axios from "axios";

const api = axios.create({
  baseURL: "https://country-state-city-search-rest-api.p.rapidapi.com",
  headers: {
    "x-rapidapi-key": "3ed4263be9msh77b27c85e689e7dp1c1a66jsn21d66c25e580",
    "x-rapidapi-host": "country-state-city-search-rest-api.p.rapidapi.com",
    Accept: "application/json",
  },
});

export default api;
