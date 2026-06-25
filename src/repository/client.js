import axios from "axios";

export const baseDomain = "https://abdurahim.maktab16.uz";

const client = axios.create({
  baseURL: baseDomain,
  headers: { "X-Custom-Header": "foobar" },
});

export default client;
