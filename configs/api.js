import axios from "axios";
import getConfig from "next/config";

const { publicRuntimeConfig } = getConfig();

export default axios.create({
  baseURL: publicRuntimeConfig.BASE_URL,
  responseType: "json",
});
