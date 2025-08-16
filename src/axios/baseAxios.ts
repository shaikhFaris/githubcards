import axios from "axios";
const GITHUBURL = "https://api.github.com/users";

export const baseAxios = axios.create({
  baseURL: GITHUBURL,
  headers: {
    Authorization: `Bearer ${process.env.GITHUB_API_TOKEN}`,
  },
});
