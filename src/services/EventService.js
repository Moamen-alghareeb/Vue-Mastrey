import axios from "axios";
// import nProgress from "nprogress";
// import NProgress from "nprogress";
const apiClient = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: false,
  headers: { Accept: "application/json", "Content-Type": "application/json" },
  timeout: 5000,
});

// apiClient.interceptors.request.use(
//   (config) => {
//     // Do something before request is sent
//     NProgress.start();
//     return config;
//   }
//   // (error) => {
//   //   // Do something with request error
//   //   return Promise.reject(error);
//   // }
// );

// axios.interceptors.response.use(
//   (response) => {
//     // Do something before response is sent
//     NProgress.done();
//     return response;
//   }
//   // (error) => {
//   //   // Do something with response error
//   //   return Promise.reject(error);
//   // }
// );

export default {
  getEvents(perPage, page) {
    return apiClient.get("/events?_page=" + page + "&_limit=" + perPage);
  },
  getEvent(id) {
    console.log(id);
    return apiClient.get("/events/" + id);
  },
  postEvent(event) {
    console.log(event);
    return apiClient.post("/events", event);
  },
};
