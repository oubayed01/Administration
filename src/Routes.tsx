import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import './assets/css/app.css';

//Start pages
import Notfound from "./components/404"
import LoginPage from "./components/login/Login.tsx"
import Forget from "./components/login/Forgot.tsx";
//End pages

//Start Data/tables
import ContractPage from './components/users/tables/Contracts.tsx'
import AdminsPage from './components/users/tables/Admins.tsx'
import UsersPage from './components/users/tables/Users.tsx'
import AbsencePage from './components/users/tables/Absence.tsx'
// import ZSalaryPage from './components/users/adminWeb/tables/ZSalary.tsx'
//End Data/tables

//Start admin SAP

//End admin SAP


//Start admin WEB
import AdminLayout from './components/common/adminLayout.tsx';
import DashboardPage from './components/users/home/DashboardPage.tsx';
import AdminInviterPage from './components/users/add/AdminInviter.tsx';
import AddContractPage from './components/users/edit/ReNewContact.tsx';
import AddAbsencePage from './components/users/add/AddAbsence.tsx';
import AddEmployeePage from './components/users/add/AddEmployee.tsx';
//End admin WEB


//profile
import DetailPage from './components/profile/details/DetailPage.tsx';
import ProfilesPage from './components/profile/details/PersonalInfoPage.tsx';
import PreferencesPage from './components/profile/details/PreferencesPage.tsx'

import UserProfileLayout from './components/profile/userProfileLayout.tsx';
import ProfilePage from './components/profile/ProfilePage.tsx';
import ChangePasswordPage from './components/profile/ChangePasswordPage.tsx';
import UserPreferencesPage from './components/profile/UserPreferencesPage.tsx'
//end profile

function router() {

  const [authenticated, setAuthenticated] = useState(false);
  const role = window.localStorage.getItem("role");

  useEffect(() => {
    const isAuthenticated = () => {
      const token = localStorage.getItem('token');

      if (!token) {
        // Token doesn't exist
        setAuthenticated(false)
      } else {

        const tokenPayload = JSON.parse(atob(token.split('.')[1])); // Decode token payload

        if (tokenPayload && tokenPayload.exp) {
          // Get expiration timestamp from the token payload
          const expirationTime = tokenPayload.exp * 1000; // Convert to milliseconds
          const currentTime = Date.now(); // Current time in milliseconds
          // console.log(expirationTime)
          if (currentTime < expirationTime) {
            // Check if the token is expired by comparing expiration time with current time
            setAuthenticated(true); // Return true if token is not expired
          } else {
            window.localStorage.removeItem("token")
            window.localStorage.removeItem("userid")
          }
        } else {
          // Invalid token or missing expiration claim
          setAuthenticated(false);
        }
      }
    };

    isAuthenticated()

  }, [])

  return (
    <Router>
      <Routes>
        {/* If authenticated, redirect away from /login */}
        {authenticated ? (
          <Route path="/login" element={<Navigate to="/" replace />} />
        ) : (
          <>
            <Route path="/login" element={<LoginPage setAuthenticated={setAuthenticated} />} />
            <Route path="*" element={<Notfound authenticated={authenticated} />} />
          </>
        )}

        {/* Authenticated Routes */}
        <Route
          path="/*"
          element={
            authenticated && (
              <Routes>
                <Route element={<AdminLayout setAuthenticated={setAuthenticated} />}>
                  <Route path="/" element={<DashboardPage />} />
                  {localStorage.getItem("role") == "ADMIN WEB" ? (
                  <>
                    <Route path="/add-employee" element={<AddEmployeePage />} />
                    <Route path="/admin-inviter" element={<AdminInviterPage />} />
                    <Route path="/renew-contract/:id" element={<AddContractPage />} />
                    <Route path="/add-absence" element={<AddAbsencePage />} />
                  </>
                ) : null}
                  <Route path="/absence" element={<AbsencePage />} />
                  <Route path="/contract" element={<ContractPage />} />
                  <Route path="/employees" element={<UsersPage />} />
                  <Route path="/admins" element={<AdminsPage />} />
                  <Route element={<UserProfileLayout />}>
                    <Route path="/profile" element={<ProfilePage />} />
                    <Route path="/change-password" element={<ChangePasswordPage />} />
                    <Route path="/preference" element={<PreferencesPage />} />
                  </Route>
                  <Route element={<DetailPage />}>
                    <Route path="/detail/:id" element={<ProfilesPage />} />
                    <Route path="/preference/:id" element={<PreferencesPage />} />
                  </Route>
                </Route>
                <Route path="*" element={<Notfound authenticated={authenticated} />} />
              </Routes>
            )
          }
        />
      </Routes>
    </Router>
  );
}


export default router;
