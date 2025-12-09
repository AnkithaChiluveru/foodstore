// apiConfig.js
import axios from "axios";

const apiUrl = axios.create({
  baseURL: "https://backend-two-psi-94.vercel.app/",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// 🔐 Automatically attach token to every request
apiUrl.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); 

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  }
)
  export default apiUrl;


// apiUrl.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");

//     // ❌ No token → stop request here & trigger error
//     if (!token) {
//       return Promise.reject({
//         response: {
//           status: 401,
//           data: { message: "Unauthorized: No token provided" },
//         },
//       });
//     }

//     // ✔ Token exists → attach it
//     config.headers["Authorization"] = `Bearer ${token}`;
//     return config;
//   }
// );


//export default apiUrl;