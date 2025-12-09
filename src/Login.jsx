// // import React from "react";
// // import { useForm } from "react-hook-form";
// // import { useDispatch } from "react-redux";
// // import { loginUser } from "./store";
// // import Swal from "sweetalert2";
// // import { useNavigate } from "react-router-dom";
// // function Login ()  {
// //   const dispatch = useDispatch();

// //   const {
// //     register,
// //     handleSubmit,
// //     setError,      // <-- to show backend errors
// //     formState: { errors },
// //   } = useForm();
// //   const navigate=useNavigate();
// //   const onSubmit = (data) => {
// //     dispatch(loginUser(data))
// //       .unwrap()
// //       .then((res) => {
// //         console.log("Login success:", res);
// //         Swal.fire("Login successful!"); // optional popup
// //       })
// //       .then(navigate("/home"))
// //       .catch((err) => {
// //         // Show backend error using react-hook-form
// //         setError("apiError", {
// //           type: "manual",
// //           message: err || "Login failed",
// //         });
// //       });
// //   };

// //   return (
// //     <div style={{ maxWidth: "400px", margin: "40px auto" }}>
// //       <h2>Login</h2>

// //       <form onSubmit={handleSubmit(onSubmit)}>
// //         {/* Email */}
// //         <div>
// //           <label>Email:</label>
// //           <input
// //             type="email"
// //             {...register("email", { required: "Email is required" })}
// //           />
// //           {errors.email && (
// //             <small style={{ color: "red" }}>{errors.email.message}</small>
// //           )}
// //         </div>

// //         {/* Password */}
// //         <div style={{ marginTop: "15px" }}>
// //           <label>Password:</label>
// //           <input
// //             type="password"
// //             {...register("password", {
// //               required: "Password is required",
// //             })}
// //           />
// //           {errors.password && (
// //             <small style={{ color: "red" }}>{errors.password.message}</small>
// //           )}
// //         </div>

// //         {/* Backend error from .catch */}
// //         {errors.apiError && (
// //           <p style={{ color: "red", marginTop: "10px" }}>
// //             {errors.apiError.message}
// //           </p>
// //         )}

// //         <button type="submit" style={{ marginTop: "20px", width: "100%" }}>
// //           Login
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Login;
// import React, { useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser } from "./store";
// import Swal from "sweetalert2";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { loading, error, isLoggedIn, message, token } = useSelector(
//     (state) => state.login
//   );

//   const {
//     register,
//     handleSubmit,
//     setError,
//     formState: { errors },
//   } = useForm();

//   useEffect(() => {
//     if (isLoggedIn && token) {
//       Swal.fire("Login Successful!", message || "Welcome!");
//       navigate("/home");
//     }
//   }, [isLoggedIn, token, message, navigate]);

//   const onSubmit = (data) => {
//     dispatch(loginUser(data))
//       .unwrap()
//       .catch((err) => {
//         setError("apiError", {
//           type: "manual",
//           message: err || "Invalid credentials",
//         });
//       });
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: "20px",
//         background: "#f7fbff", // soft very light blue
//       }}
//     >
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "380px",
//           padding: "25px 30px",
//           border: "1px solid #cfe2ff", // soft border blue
//           borderRadius: "12px",
//           background: "#ffffff",
//           boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
//         }}
//       >
//         <h2
//           style={{
//             textAlign: "center",
//             fontSize: "24px",
//             marginBottom: "20px",
//             color: "#2a4d69", // soft navy blue
//           }}
//         >
//           Login
//         </h2>

//         <form onSubmit={handleSubmit(onSubmit)}>

//           {/* Email */}
//           <div style={{ marginBottom: "15px", display: "flex", flexDirection: "column" }}>
//             <label style={{ marginBottom: "5px", fontSize: "14px", color: "#2a4d69" }}>
//               Email
//             </label>
//             <input
//               type="email"
//               style={{
//                 padding: "10px 12px",
//                 fontSize: "14px",
//                 border: "1px solid #bcd0f7", // light blue border
//                 borderRadius: "8px",
//                 outline: "none",
//                 background: "#f9fbff", // slight blue tint
//               }}
//               {...register("email", { required: "Email is required" })}
//             />
//             {errors.email && (
//               <p style={{ fontSize: "12px", marginTop: "4px", color: "#d9534f" }}>
//                 {errors.email.message}
//               </p>
//             )}
//           </div>

//           {/* Password */}
//           <div style={{ marginBottom: "15px", display: "flex", flexDirection: "column" }}>
//             <label style={{ marginBottom: "5px", fontSize: "14px", color: "#2a4d69" }}>
//               Password
//             </label>
//             <input
//               type="password"
//               style={{
//                 padding: "10px 12px",
//                 fontSize: "14px",
//                 border: "1px solid #bcd0f7",
//                 borderRadius: "8px",
//                 outline: "none",
//                 background: "#f9fbff",
//               }}
//               {...register("password", { required: "Password is required" })}
//             />
//             {errors.password && (
//               <p style={{ fontSize: "12px", marginTop: "4px", color: "#d9534f" }}>
//                 {errors.password.message}
//               </p>
//             )}
//           </div>

//           {/* API Error */}
//           {errors.apiError && (
//             <p style={{ fontSize: "12px", marginBottom: "10px", color: "#d9534f" }}>
//               {errors.apiError.message}
//             </p>
//           )}

//           {/* Redux Error */}
//           {error && (
//             <p style={{ fontSize: "12px", marginBottom: "10px", color: "#d9534f" }}>
//               {error}
//             </p>
//           )}

//           {/* Loading */}
//           {loading && (
//             <p style={{ fontSize: "13px", textAlign: "center", marginBottom: "10px", color: "#2a4d69" }}>
//               Logging in...
//             </p>
//           )}

//           {/* Submit */}
//           <button
//             type="submit"
//             style={{
//               width: "100%",
//               padding: "10px 0",
//               marginTop: "5px",
//               border: "none",
//               borderRadius: "8px",
//               background: "#a8e6cf", // soft mint green
//               fontSize: "15px",
//               cursor: "pointer",
//             }}
//           >
//             Login
//           </button>

//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, logoutUser, loginFromStorage } from "./store";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const prevLoggedIn = useRef(false);

  const { loading, error, isLoggedIn, message, token } = useSelector(
    (state) => state.login
  );

  const { register, handleSubmit, setError, formState: { errors } } = useForm();

  // Sync localStorage token on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken && !isLoggedIn) {
      dispatch(loginFromStorage({ token: storedToken }));
    }
  }, [dispatch, isLoggedIn]);

  // SweetAlert fires only on login
  useEffect(() => {
    if (isLoggedIn && !prevLoggedIn.current) {
      Swal.fire("Login Successful!", message || "Welcome!");
      navigate("/home");
    }
    prevLoggedIn.current = isLoggedIn;
  }, [isLoggedIn, message, navigate]);

  const onSubmit = (data) => {
    if (isLoggedIn) return;
    dispatch(loginUser(data))
      .unwrap()
      .catch((err) => {
        setError("apiError", { type: "manual", message: err || "Invalid credentials" });
      });
  };

  const handleLogout = () => {
    if (!isLoggedIn) return;
    dispatch(logoutUser());
    Swal.fire("Logged Out!", "You have been logged out.", "info");
    navigate("/");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px", background: "#f7fbff" }}>
      <div style={{ width: "100%", maxWidth: "400px", padding: "25px", border: "1px solid #cfe2ff", borderRadius: "12px", background: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
        <h2 style={{ textAlign: "center", fontSize: "24px", marginBottom: "20px", color: "#2a4d69" }}>
          {isLoggedIn ? "Welcome Back!" : "Login"}
        </h2>

        {!isLoggedIn && (
          <form onSubmit={handleSubmit(onSubmit)}>
            <div style={{ marginBottom: "10px" }}>
              <label>Email</label>
              <input type="email" {...register("email", { required: "Email is required" })} style={{ width: "100%", padding: "8px", marginTop: "4px", borderRadius: "6px", border: "1px solid #bcd0f7" }} />
              {errors.email && <p style={{ color: "red", fontSize: "12px" }}>{errors.email.message}</p>}
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label>Password</label>
              <input type="password" {...register("password", { required: "Password is required" })} style={{ width: "100%", padding: "8px", marginTop: "4px", borderRadius: "6px", border: "1px solid #bcd0f7" }} />
              {errors.password && <p style={{ color: "red", fontSize: "12px" }}>{errors.password.message}</p>}
            </div>

            {errors.apiError && <p style={{ color: "red", fontSize: "12px" }}>{errors.apiError.message}</p>}
            {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}

            <button type="submit" style={{ width: "100%", padding: "10px", marginTop: "10px", borderRadius: "6px", background: "#a8e6cf", border: "none", cursor: "pointer" }}>Login</button>
          </form>
        )}

        <button onClick={handleLogout} style={{ width: "100%", padding: "10px", marginTop: "10px", borderRadius: "6px", background: "#ff8b94", border: "none", cursor: isLoggedIn ? "pointer" : "not-allowed" }} disabled={!isLoggedIn}>Logout</button>

        {loading && <p style={{ textAlign: "center", marginTop: "10px", color: "#2a4d69" }}>Processing...</p>}
      </div>
    </div>
  );
}

export default Login;
