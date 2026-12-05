import axios from "axios";
import { message } from "antd";

export const axiosConfig = axios.create({
  baseURL: "https://appliance-ninjas.com/",
  headers: {
    "Content-Type": "application/json",
    "accept": "*/*",
  },
});

axiosConfig.interceptors.response.use(
    (config) => config,
    (error) => {
      const status = error.response?.status;
      const serverMsg = error.response?.data?.message;

      if (status === 429) {
        message.error({
          content:
              "The form could be submitted only once every 10 minutes. Please try again at a later time",
          duration: 7,
          className: "custom-message",
        });
      } else {
        message.error({
          content: serverMsg ?? error.message ?? "Error occurred",
        });
      }

      return Promise.reject(error);
    }
);