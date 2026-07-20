import React, { Fragment, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Signin from "./layouts/authentication/sign-in";
import Verification from "./layouts/authentication/verification";
import Dashboard from "./layouts/Dashboard/index";
import EAsset from "./layouts/eAsset";
import ECommercial from "./layouts/eCommercial";
import EFinancials from "./layouts/eFinancials";
// import Employees from "./layouts/employees";
import MasterFileMaintenance from "./layouts/HumanResource/MasterFileMaintenance";
import EmployeeDetails from "./layouts/HumanResource/EmployeeDetails";
import LeaveDetails from "./layouts/HumanResource/LeaveDetails";
import AttendanceDetails from "./layouts/HumanResource/AttendanceDetails";
import PayrollDetails from "./layouts/HumanResource/PayrollDetails";
import PayrollDashboard from "./layouts/Payroll/Dashboard";
import PayrollMasterFileMaintenance from "./layouts/Payroll/MasterFileMaintenance";
import PayrollEmployeeSalary from "./layouts/Payroll/EmployeeSalary";
import PayrollBatches from "./layouts/Payroll/PayrollBatches";
import PayrollOvertime from "./layouts/Payroll/Overtime";
import PayrollLoansAdvances from "./layouts/Payroll/LoansAdvances";
import PayrollProcessing from "./layouts/Payroll/PayrollProcessing";
import PayrollApproval from "./layouts/Payroll/PayrollApproval";
import PayrollPayments from "./layouts/Payroll/Payments";
import PayrollPayslips from "./layouts/Payroll/Payslips";
import PayrollFinanceIntegration from "./layouts/Payroll/FinanceIntegration";
import PayrollReports from "./layouts/Payroll/Reports";
import PayrollUtilities from "./layouts/Payroll/Utilities";
import PublicRoute from "./route/PublicRoute";
import ProtectedRoute from "./route/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import Slidebar from "./Components/Slidebar/Slidebar";
import Textlogo from "./assets/images/Textlogo.png";

function App() {
  const { isLoggedIn, loading } = useSelector((state) => state.auth);
  const { isOnline } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", isOnline ? "#F2F2F2" : "#1B5C20");
    }
  }, [isOnline]);

  return (
    <div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      {isOnline ? (
        <Fragment>
          {loading ? (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                fontSize: 18,
                color: "#1B5C20",
              }}
            >
              Validating user token. Please wait...
            </div>
          ) : (
            <>
              {isLoggedIn ? (
                <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#F2F2F2" }}>
                  <Slidebar
                    mobileOpen={mobileOpen}
                    onMobileClose={() => setMobileOpen(false)}
                  />
                  <Box
                    component="main"
                    sx={{
                      flexGrow: 1,
                      overflow: "auto",
                      display: "flex",
                      flexDirection: "column",
                      minWidth: 0,
                    }}
                  >
                    {/* Mobile top bar: menu toggle shows/hides the slider */}
                    <Box
                      sx={{
                        display: { xs: "flex", md: "none" },
                        alignItems: "center",
                        gap: 1,
                        px: 1.5,
                        py: 1,
                        backgroundColor: "#1B5C20",
                        position: "sticky",
                        top: 0,
                        zIndex: 1201,
                        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                      }}
                    >
                      <IconButton
                        onClick={() => setMobileOpen(true)}
                        sx={{ color: "#fff" }}
                        size="small"
                      >
                        <MenuIcon />
                      </IconButton>
                      <Box
                        component="img"
                        src={Textlogo}
                        alt="BizTrack"
                        sx={{ height: 30, objectFit: "contain" }}
                      />
                    </Box>

                    <Box sx={{ p: 3, flexGrow: 1 }}>
                      <Routes>
                        <Route element={<ProtectedRoute />}>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/dashboard" element={<Dashboard />} />
                          <Route path="/eAsset" element={<EAsset />} />
                          <Route path="/eCommercial" element={<ECommercial />} />
                          <Route path="/eFinancials" element={<EFinancials />} />
                          <Route
                            path="/hr/master-file"
                            element={<MasterFileMaintenance />}
                          />
                          <Route path="/hr/employees" element={<EmployeeDetails />} />
                          <Route path="/hr/leave" element={<LeaveDetails />} />
                          <Route
                            path="/hr/attendance"
                            element={<AttendanceDetails />}
                          />
                          <Route path="/hr/payroll" element={<PayrollDetails />} />

                          {/* Payroll module */}
                          <Route path="/payroll/dashboard" element={<PayrollDashboard />} />
                          <Route path="/payroll/master-file" element={<PayrollMasterFileMaintenance />} />
                          <Route path="/payroll/employee-salary" element={<PayrollEmployeeSalary />} />
                          <Route path="/payroll/batches" element={<PayrollBatches />} />
                          <Route path="/payroll/overtime" element={<PayrollOvertime />} />
                          <Route path="/payroll/loans-advances" element={<PayrollLoansAdvances />} />
                          <Route path="/payroll/processing" element={<PayrollProcessing />} />
                          <Route path="/payroll/approval" element={<PayrollApproval />} />
                          <Route path="/payroll/payments" element={<PayrollPayments />} />
                          <Route path="/payroll/payslips" element={<PayrollPayslips />} />
                          <Route path="/payroll/finance-integration" element={<PayrollFinanceIntegration />} />
                          <Route path="/payroll/reports" element={<PayrollReports />} />
                          <Route path="/payroll/utilities" element={<PayrollUtilities />} />

                          <Route path="/*" element={<Dashboard />} />
                        </Route>
                      </Routes>
                    </Box>
                  </Box>
                </Box>
              ) : (
                <Routes>
                  <Route element={<Signin />} path="/*" />
                  <Route element={<Signin />} path="/login" />
                  <Route element={<PublicRoute />}>
                    <Route element={<Verification />} path="/Verification" />
                  </Route>
                </Routes>
              )}
            </>
          )}
        </Fragment>
      ) : (
        <Fragment>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
              fontSize: 18,
              color: "#1B5C20",
            }}
          >
            No internet connection. Please check your network.
          </div>
        </Fragment>
      )}
    </div>
  );
}

export default App;
