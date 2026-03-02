import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {toast} from "react-toastify"
const SignUpSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, "Username must be at least 3 characters")
    .required("Username is required"),
  password: Yup.string()
    .matches(/^[A-Z]/, "Password must start with a capital letter")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[0-9]/, "Password must contain at least one digit")
    .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one special character")
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  mobilenumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),
});
const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = async (values, { setSubmitting }) => {
    const res = await fetch("http://localhost:3500/api/user/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (data.msg === "Success") {
      // alert("Signup Success!");
      toast.success("sign up Succesffully")
      navigate("/login");
    } else {
      // alert(data.msg || "Signup Failed!");
      toast.danger("sign up failed")

    }
    setSubmitting(false);
  };
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }} >
      <div className="card shadow p-4 border-0" style={{ width: "400px", borderRadius: "12px" }}>
        <h2 className="text-center mb-4 fw-bold">Sign Up</h2>
        <Formik initialValues={{
            username: "",
            password: "",
            email: "",
            mobilenumber: "",
          }}
          validationSchema={SignUpSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <Field type="text" name="username" placeholder="Enter your username" className="form-control" />
                <ErrorMessage name="username" component="div" className="text-danger mt-1"/>
              </div>
               <div className="mb-3 position-relative">
              <label className="form-label fw-semibold">Password</label>
              <div style={{ position: "relative" }}>
              <Field name="password"
               type={showPassword ? "text" : "password"}
               placeholder="Enter your password"
               className="form-control"
               style={{ paddingRight: "40px" }} 
             />
            <span onClick={() => setShowPassword(!showPassword)}
              style={{
               position: "absolute",
               right: "12px",
               top: "50%",
               transform: "translateY(-50%)",
               cursor: "pointer",
               fontSize: "20px",
               color: "#555",
              }}
              >
               {showPassword ? (
               <i className="bi bi-eye-fill"></i>
               ) : (
                <i className="bi bi-eye-slash-fill"></i>
               )}
              </span>
              </div>
                 <ErrorMessage name="password" component="div" className="text-danger mt-1" />
              </div> 

              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <Field type="email" name="email" placeholder="Enter your email" className="form-control"/>
                <ErrorMessage name="email" component="div" className="text-danger mt-1"/>
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Mobile Number</label>
                <Field type="text" name="mobilenumber" placeholder="Enter your mobile number" className="form-control"/>
                <ErrorMessage name="mobilenumber" component="div" className="text-danger mt-1" />
              </div>
              <button type="submit" className="btn btn-primary w-100 btn-lg mt-2" disabled={isSubmitting} >
                {isSubmitting ? "Signing Up..." : "Sign Up"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
export default SignUp;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import { toast } from "react-toastify";

// const SignUpSchema = Yup.object().shape({
//   username: Yup.string()
//     .min(3, "Username must be at least 3 characters")
//     .required("Username is required"),

//   password: Yup.string()
//     .matches(/^[A-Z]/, "Password must start with a capital letter")
//     .matches(/[a-z]/, "Password must contain at least one lowercase letter")
//     .matches(/[0-9]/, "Password must contain at least one digit")
//     .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain one special character")
//     .min(6, "Password must be at least 6 characters")
//     .required("Password is required"),

//   email: Yup.string().email("Invalid email").required("Email is required"),

//   mobilenumber: Yup.string()
//     .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
//     .required("Mobile number is required"),
// });

// export default function SignUp() {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);

//   const handleSubmit = async (values, { setSubmitting }) => {
//     try {
//       const res = await fetch("http://localhost:3500/api/user/signup", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(values),
//       });

//       const data = await res.json();

//       if (data.msg === "Success") {
//         toast.success("Signup successful");
//         navigate("/login");
//       } else {
//         toast.error(data.msg || "Signup failed");
//       }
//     } catch {
//       toast.error("Server error");
//     }
//     setSubmitting(false);
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
//       <div className="card shadow p-4 border-0" style={{ width: 400, borderRadius: 12 }}>
//         <h2 className="text-center mb-4 fw-bold">Sign Up</h2>

//         <Formik
//           initialValues={{
//             username: "",
//             password: "",
//             email: "",
//             mobilenumber: "",
//           }}
//           validationSchema={SignUpSchema}
//           onSubmit={handleSubmit}
//         >
//           {({ isSubmitting }) => (
//             <Form>
//               {/* Username */}
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Username</label>
//                 <Field name="username" className="form-control" />
//                 <ErrorMessage name="username" component="div" className="text-danger mt-1" />
//               </div>

//               {/* Password */}
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Password</label>

//                 <div style={{ position: "relative" }}>
//                   <Field
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     className="form-control"
//                     placeholder="Enter password"
//                     style={{ paddingRight: "40px" }}
//                   />

//                   <span
//                     onClick={() => setShowPassword(!showPassword)}
//                     style={{
//                       position: "absolute",
//                       right: 12,
//                       top: "50%",
//                       transform: "translateY(-50%)",
//                       cursor: "pointer",
//                       fontSize: 18,
//                     }}
//                   >
//                     {showPassword ? "🙈" : "👁️"}
//                   </span>
//                 </div>

//                 <ErrorMessage name="password" component="div" className="text-danger mt-1" />
//               </div>

//               {/* Email */}
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Email</label>
//                 <Field type="email" name="email" className="form-control" />
//                 <ErrorMessage name="email" component="div" className="text-danger mt-1" />
//               </div>

//               {/* Mobile */}
//               <div className="mb-3">
//                 <label className="form-label fw-semibold">Mobile Number</label>
//                 <Field name="mobilenumber" className="form-control" />
//                 <ErrorMessage name="mobilenumber" component="div" className="text-danger mt-1" />
//               </div>

//               <button
//                 type="submit"
//                 className="btn btn-primary w-100 fw-bold"
//                 disabled={isSubmitting}
//               >
//                 {isSubmitting ? "Signing Up..." : "Sign Up"}
//               </button>
//             </Form>
//           )}
//         </Formik>
//       </div>
//     </div>
//   );
// }
