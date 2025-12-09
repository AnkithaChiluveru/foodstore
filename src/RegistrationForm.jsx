// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useForm } from "react-hook-form";

// import { registerUser } from "./store";
// import { useNavigate } from "react-router-dom";
// function  RegistrationForm() 
// {
//   const dispatch = useDispatch();
//   const { loading, message, error } = useSelector((state) => state.auth);
//   const navigate=useNavigate();
//   // useForm hook with error state
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors }
//   } = useForm();

//   const onSubmit = (data) => {
//     dispatch(registerUser(data));
//     navigate("/login");
//     reset();
//   };

//   return (
//     <div style={{ padding: "30px", maxWidth: "400px", margin: "auto" }}>
//       <h2>Registration</h2>

//       <form onSubmit={handleSubmit(onSubmit)}>
        
//         {/* Username */}
//         <input
//           type="text"
//           placeholder="Username"
//           {...register("username", { required: "Username is required" })}
//         />
//         {errors.username && (
//           <p style={{ color: "red" }}>{errors.username.message}</p>
//         )}
//         <br /><br />

//         {/* Email */}
//         <input
//           type="email"
//           placeholder="Email"
//           {...register("email", {
//             required: "Email is required",
//             pattern: {
//               value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//               message: "Enter a valid email"
//             }
//           })}
//         />
//         {errors.email && (
//           <p style={{ color: "red" }}>{errors.email.message}</p>
//         )}
//         <br /><br />

//         {/* Password */}
//         <input
//           type="password"
//           placeholder="Password"
//           {...register("password", {
//             required: "Password is required",
//             minLength: { value: 6, message: "Minimum 6 characters required" }
//           })}
//         />
//         {errors.password && (
//           <p style={{ color: "red" }}>{errors.password.message}</p>
//         )}
//         <br /><br />

//         {/* Phone */}
//         <input
//           type="text"
//           placeholder="Phone"
//           {...register("phone", {
//             required: "Phone number is required",
//             pattern: {
//               value: /^[0-9]{10}$/,
//               message: "Phone must be 10 digits"
//             }
//           })}
//         />
//         {errors.phone && (
//           <p style={{ color: "red" }}>{errors.phone.message}</p>
//         )}
//         <br /><br />

//         {/* Address */}
//         <input
//           type="text"
//           placeholder="Address"
//           {...register("address", { required: "Address is required" })}
//         />
//         {errors.address && (
//           <p style={{ color: "red" }}>{errors.address.message}</p>
//         )}
//         <br /><br />

//         <button type="submit" disabled={loading}>
//           Register
//         </button>

//         <button type="button" onClick={() => reset()}>Reset</button>
//       </form>

//       {message && <p style={{ color: "green" }}>{message}</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </div>
//   );
// }


// export default RegistrationForm;



import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { registerUser } from "./store";
import { useNavigate } from "react-router-dom";

function RegistrationForm() {
  const dispatch = useDispatch();
  const { loading, message, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    dispatch(registerUser(data));
    navigate("/login");
    reset();
  };

  return (
    <div className="layout-wrapper">
      <div className="layout-card">
        <h2 className="layout-title">Create Account</h2>

        <form className="layout-form" onSubmit={handleSubmit(onSubmit)}>
          
          <input
            className="layout-input"
            type="text"
            placeholder="Username"
            {...register("username", { required: "Username is required" })}
          />
          {errors.username && (
            <p className="layout-error">{errors.username.message}</p>
          )}

          <input
            className="layout-input"
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email"
              }
            })}
          />
          {errors.email && <p className="layout-error">{errors.email.message}</p>}

          <input
            className="layout-input"
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Minimum 6 characters required" }
            })}
          />
          {errors.password && (
            <p className="layout-error">{errors.password.message}</p>
          )}

          <input
            className="layout-input"
            type="text"
            placeholder="Phone"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Phone must be 10 digits"
              }
            })}
          />
          {errors.phone && <p className="layout-error">{errors.phone.message}</p>}

          <input
            className="layout-input"
            type="text"
            placeholder="Address"
            {...register("address", { required: "Address is required" })}
          />
          {errors.address && (
            <p className="layout-error">{errors.address.message}</p>
          )}

          <button className="layout-btn" type="submit" disabled={loading}>
            Register
          </button>

          <button className="layout-btn-reset" type="button" onClick={() => reset()}>
            Reset
          </button>
        </form>

        {message && <p className="layout-success">{message}</p>}
        {error && <p className="layout-error">{error}</p>}
      </div>
    </div>
  );
}

export default RegistrationForm;
