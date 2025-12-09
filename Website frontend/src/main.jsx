import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router-dom";
import SignUp from './components/Signup';
import Login from './components/Login';
import Home from './components/Home';
import Aboutus from './components/Aboutus';
import TechnologiesPage from './components/Courses';
import Contactus from './components/Contactus';
import RegisterForm from './components/Register';
import ChangePassword from './components/changePassword';
import AdminStudents from './admin/ViewRegistrations';
import ForgotPassword from './components/ForgetPassword';
import ResetPassword from './components/ResetPassword';
import AccountInformation from './components/AccountInformation';
import RegisteredCourses from './components/registeredCourses';
import AdminRegisters from './admin/manageStudents';
import ViewStudent from './admin/viewDetails';
import EditStudent from './admin/EditDetails';
import AddTechnology from './admin/AddTechnology';
import ManageTechnologies from './admin/ManageTechnology';
import PaymentForm from './payment/PaymentForm';
import PendingPayments from './payment/PaymentPending';
  const router = createBrowserRouter([
    {
        path:"/",
        element:<App></App>,
        children:[
          {
            path:"/signup",
            element:<SignUp></SignUp>
         },
         {
          path:"/login",
          element:<Login></Login>
         },
         {
          path:"/",
          element:<Home></Home>
         },
         {
          path:"/aboutus",
          element:<Aboutus></Aboutus>
         },
         {
          path:"/courses",
          element:<TechnologiesPage></TechnologiesPage>
         },
         {
          path:"/contactus",
          element:<Contactus></Contactus>
         },
         {
          path:"/register",
          element:<RegisterForm></RegisterForm>
         },
         {
          path:"/change",
          element:<ChangePassword></ChangePassword>
         },
         {
          path:"/admin-students",
          element:<AdminStudents></AdminStudents>
         },
         {
          path:"/forgot",
          element:<ForgotPassword></ForgotPassword>
        },
        {
          path:"/reset/:token/:username",
          element:<ResetPassword></ResetPassword>
        }, 
        {
          path:"/account-info",
          element:<AccountInformation></AccountInformation>
        },
        {
          path:"/registered-courses",
          element:<RegisteredCourses></RegisteredCourses>
        },
        {
          path:"/admin-registers",
          element:<AdminRegisters></AdminRegisters>
        },
        {
          path:"/student/:id",
          element:<ViewStudent></ViewStudent>
        },
        {
          path:"/edit-student/:id",
          element:<EditStudent></EditStudent>
        },
        {
          path:"/admin-add-technology",
          element:<AddTechnology></AddTechnology>
        },
        {
          path:"/admin-technologies",
          element:<ManageTechnologies></ManageTechnologies>
        },
        {
          path:"/payments/add",
          element:<PaymentForm></PaymentForm>
        },
        {
          path:"/admin/pending-payments",
          element:<PendingPayments></PendingPayments>
        }
        ],
      },
      
]);
    createRoot(document.getElementById('root')).render(
           <RouterProvider router={router}>
           </RouterProvider>
         
     )