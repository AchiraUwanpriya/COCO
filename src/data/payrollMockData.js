// Mock data source for the Payroll module.
//
// There is no live Payroll backend yet (unlike Bank/Department/etc. which
// call real endpoints in ../service). Until those endpoints exist, every
// Payroll entity is served from this file through action/Payroll.js, which
// dispatches the same REQUEST/SUCCESS/FAIL cycle a real API call would.
// Swap the body of getPayrollEntityList in action/Payroll.js for a real
// service call per entity when the backend is ready — the reducer, screens
// and Redux state shape do not need to change.
import { EMPLOYEES } from "./employees";

const BASIC_BY_GRADE = {
  "05 - Manager": 135000,
  "08 - Executive": 75000,
  "09 - Staff": 55000,
};

const employeeBasic = (e) =>
  BASIC_BY_GRADE[e.grade] ||
  (e.employmentCategory === "Daily Wages" ? 42000 : 50000);

// ---------------------------------------------------------------------------
// 2. Master File Maintenance
// ---------------------------------------------------------------------------
const payrollPeriods = [
  { id: "PP-2026-07", code: "2026-07", name: "July 2026", startDate: "2026-07-01", endDate: "2026-07-31", payDate: "2026-08-05", status: "Open" },
  { id: "PP-2026-06", code: "2026-06", name: "June 2026", startDate: "2026-06-01", endDate: "2026-06-30", payDate: "2026-07-05", status: "Closed" },
  { id: "PP-2026-05", code: "2026-05", name: "May 2026", startDate: "2026-05-01", endDate: "2026-05-31", payDate: "2026-06-05", status: "Closed" },
  { id: "PP-2026-04", code: "2026-04", name: "April 2026", startDate: "2026-04-01", endDate: "2026-04-30", payDate: "2026-05-05", status: "Closed" },
];

const payrollComponents = [
  { id: "BASIC", code: "BASIC", name: "Basic Salary", type: "Earning", payType: "Fixed Amount", calcMethod: "Fixed", taxable: true, epf: true, etf: false, otPayable: false, sortOrder: 1, status: "Active" },
  { id: "TA", code: "TA", name: "Transport Allowance", type: "Earning", payType: "Fixed Amount", calcMethod: "Fixed", taxable: true, epf: false, etf: false, otPayable: false, sortOrder: 2, status: "Active" },
  { id: "MA", code: "MA", name: "Medical Allowance", type: "Earning", payType: "Fixed Amount", calcMethod: "Fixed", taxable: true, epf: false, etf: false, otPayable: false, sortOrder: 3, status: "Active" },
  { id: "MEAL", code: "MEAL", name: "Meal Allowance", type: "Earning", payType: "Fixed Amount", calcMethod: "Fixed", taxable: true, epf: false, etf: false, otPayable: false, sortOrder: 4, status: "Active" },
  { id: "ATT", code: "ATT", name: "Attendance Allowance", type: "Earning", payType: "Fixed Amount", calcMethod: "Fixed", taxable: true, epf: false, etf: false, otPayable: false, sortOrder: 5, status: "Active" },
  { id: "OT", code: "OT", name: "Overtime Pay", type: "Earning", payType: "Manual Entry", calcMethod: "Based on OT", taxable: true, epf: true, etf: false, otPayable: true, sortOrder: 6, status: "Active" },
  { id: "BONUS", code: "BONUS", name: "Performance Bonus", type: "Earning", payType: "Manual Entry", calcMethod: "Manual", taxable: true, epf: true, etf: false, otPayable: false, sortOrder: 7, status: "Active" },
  { id: "EPF_E", code: "EPF", name: "EPF Contribution (Employee)", type: "Deduction", payType: "Percentage", calcMethod: "Based on Basic", taxable: true, epf: true, etf: false, otPayable: false, sortOrder: 8, status: "Active" },
  { id: "ETF_E", code: "ETF", name: "ETF Contribution (Employee)", type: "Deduction", payType: "Percentage", calcMethod: "Based on Basic", taxable: true, epf: false, etf: true, otPayable: false, sortOrder: 9, status: "Active" },
  { id: "PAYE", code: "PAYE", name: "Income Tax (PAYE)", type: "Deduction", payType: "Formula", calcMethod: "Based on Tax Table", taxable: true, epf: false, etf: false, otPayable: false, sortOrder: 10, status: "Active" },
  { id: "LOAN_D", code: "LOAN", name: "Loan Installment", type: "Deduction", payType: "Manual Entry", calcMethod: "Manual", taxable: false, epf: false, etf: false, otPayable: false, sortOrder: 11, status: "Active" },
  { id: "ADV_D", code: "ADV", name: "Salary Advance Recovery", type: "Deduction", payType: "Manual Entry", calcMethod: "Manual", taxable: false, epf: false, etf: false, otPayable: false, sortOrder: 12, status: "Active" },
];

const salaryStructures = [
  { id: "SS-MGR", code: "SS-MGR", name: "Manager Grade Structure", grade: "05 - Manager", components: "BASIC, TA, MA, MEAL, ATT, BONUS", status: "Active" },
  { id: "SS-EXE", code: "SS-EXE", name: "Executive Grade Structure", grade: "08 - Executive", components: "BASIC, TA, MA, MEAL", status: "Active" },
  { id: "SS-STF", code: "SS-STF", name: "Staff Grade Structure", grade: "09 - Staff", components: "BASIC, TA, MEAL, ATT", status: "Active" },
  { id: "SS-DW", code: "SS-DW", name: "Daily Wages Structure", grade: "Daily Wages", components: "BASIC, ATT, OT", status: "Active" },
];

// Reuses the same earning/deduction catalogue under the "Salary Components"
// tab (Employee Salary section references the same master list).
const salaryComponents = payrollComponents;

const glMapping = [
  { id: "GL-BASIC", componentCode: "BASIC", componentName: "Basic Salary", debitAccount: "5010 - Salaries & Wages", creditAccount: "2010 - Salaries Payable", status: "Active" },
  { id: "GL-TA", componentCode: "TA", componentName: "Transport Allowance", debitAccount: "5011 - Staff Allowances", creditAccount: "2010 - Salaries Payable", status: "Active" },
  { id: "GL-OT", componentCode: "OT", componentName: "Overtime Pay", debitAccount: "5012 - Overtime Expense", creditAccount: "2010 - Salaries Payable", status: "Active" },
  { id: "GL-EPF", componentCode: "EPF", componentName: "EPF Contribution (Employee)", debitAccount: "2010 - Salaries Payable", creditAccount: "2021 - EPF Payable", status: "Active" },
  { id: "GL-ETF", componentCode: "ETF", componentName: "ETF Contribution (Employee)", debitAccount: "2010 - Salaries Payable", creditAccount: "2022 - ETF Payable", status: "Active" },
  { id: "GL-PAYE", componentCode: "PAYE", componentName: "Income Tax (PAYE)", debitAccount: "2010 - Salaries Payable", creditAccount: "2023 - PAYE Payable", status: "Active" },
];

const taxConfiguration = [
  { id: "PAYE-1", bracket: "1", fromAmount: 0, toAmount: 150000, rate: "0%", status: "Active" },
  { id: "PAYE-2", bracket: "2", fromAmount: 150001, toAmount: 233333, rate: "6%", status: "Active" },
  { id: "PAYE-3", bracket: "3", fromAmount: 233334, toAmount: 275000, rate: "18%", status: "Active" },
  { id: "PAYE-4", bracket: "4", fromAmount: 275001, toAmount: 316667, rate: "24%", status: "Active" },
  { id: "PAYE-5", bracket: "5", fromAmount: 316668, toAmount: 358333, rate: "30%", status: "Active" },
  { id: "PAYE-6", bracket: "6", fromAmount: 358334, toAmount: null, rate: "36%", status: "Active" },
];

const epfEtfConfiguration = [
  { id: "EPF-EMP", type: "EPF", contributor: "Employee", rate: "8%", basedOn: "Basic Salary", status: "Active" },
  { id: "EPF-CO", type: "EPF", contributor: "Employer", rate: "12%", basedOn: "Basic Salary", status: "Active" },
  { id: "ETF-CO", type: "ETF", contributor: "Employer", rate: "3%", basedOn: "Basic Salary", status: "Active" },
];

const bankConfiguration = [
  { id: "BC-1", bank: "National Savings Bank", branchCode: "076", swiftCode: "-", fileFormat: "CSV", status: "Active" },
  { id: "BC-2", bank: "Bank of Ceylon", branchCode: "012", swiftCode: "BCEYLKLX", fileFormat: "CSV", status: "Active" },
  { id: "BC-3", bank: "Commercial Bank", branchCode: "004", swiftCode: "CCEYLKLX", fileFormat: "TXT", status: "Active" },
  { id: "BC-4", bank: "People's Bank", branchCode: "007", swiftCode: "PSBKLKLX", fileFormat: "CSV", status: "Active" },
];

// ---------------------------------------------------------------------------
// 3. Employee Salary
// ---------------------------------------------------------------------------
const employeeSalary = EMPLOYEES.map((e) => {
  const basic = employeeBasic(e);
  return {
    id: e.empNo,
    empNo: e.empNo,
    name: e.name,
    designation: e.designation,
    department: e.department,
    grade: e.grade,
    basic,
    allowances: Math.round(basic * 0.15),
    effectiveDate: e.joinDate,
    status: e.status,
  };
});

const salaryRevision = EMPLOYEES.slice(0, 8).map((e, i) => {
  const newBasic = employeeBasic(e);
  const oldBasic = Math.round(newBasic / 1.08);
  return {
    id: `REV-${e.empNo}`,
    empNo: e.empNo,
    name: e.name,
    oldBasic,
    newBasic,
    increasePct: "8%",
    effectiveDate: "2026-01-01",
    reason: i % 2 === 0 ? "Annual Increment" : "Promotion",
    status: "Approved",
  };
});

const incrementHistory = salaryRevision.map((r) => ({
  ...r,
  id: `HIST-${r.empNo}`,
  cycle: "2026 Annual Review",
}));

// ---------------------------------------------------------------------------
// 4. Payroll Batches
// ---------------------------------------------------------------------------
const batchManagement = [
  { id: "BATCH-2026-07", name: "July 2026 Monthly Batch", period: "July 2026", employeeCount: EMPLOYEES.length, type: "Monthly", status: "In Progress" },
  { id: "BATCH-2026-06", name: "June 2026 Monthly Batch", period: "June 2026", employeeCount: EMPLOYEES.length, type: "Monthly", status: "Completed" },
  { id: "BATCH-2026-DW-07", name: "July 2026 Daily Wages Batch", period: "July 2026", employeeCount: 6, type: "Daily Wages", status: "Pending" },
];

const batchEmployeeSelection = EMPLOYEES.slice(0, 12).map((e) => ({
  id: `SEL-${e.empNo}`,
  empNo: e.empNo,
  name: e.name,
  department: e.department,
  batch: "July 2026 Monthly Batch",
  included: true,
  status: "Selected",
}));

const batchApproval = batchManagement.map((b) => ({
  ...b,
  id: `APR-${b.id}`,
  submittedBy: "Payroll Admin",
  submittedOn: "2026-07-28",
}));

// ---------------------------------------------------------------------------
// 5. Overtime
// ---------------------------------------------------------------------------
const overtimeEntry = EMPLOYEES.slice(0, 10).map((e, i) => ({
  id: `OT-${e.empNo}`,
  empNo: e.empNo,
  name: e.name,
  date: `2026-07-${String(10 + (i % 15)).padStart(2, "0")}`,
  hours: (2 + (i % 4)),
  rate: "1.5x",
  amount: (2 + (i % 4)) * 450,
  status: i % 3 === 0 ? "Pending" : "Approved",
}));

const overtimeApproval = overtimeEntry.filter((o) => o.status === "Pending");

const overtimeSummary = [
  { id: "OTS-1", department: "Plant Operations", totalHours: 142, totalAmount: 63900, month: "July 2026" },
  { id: "OTS-2", department: "Quality Assurance", totalHours: 58, totalAmount: 26100, month: "July 2026" },
  { id: "OTS-3", department: "Warehouse", totalHours: 96, totalAmount: 43200, month: "July 2026" },
];

// ---------------------------------------------------------------------------
// 6. Loans & Advances
// ---------------------------------------------------------------------------
const loanManagement = EMPLOYEES.slice(0, 6).map((e, i) => ({
  id: `LOAN-${e.empNo}`,
  empNo: e.empNo,
  name: e.name,
  loanType: i % 2 === 0 ? "Personal Loan" : "Salary Loan",
  amount: 100000 + i * 25000,
  installments: 12,
  balance: Math.round((100000 + i * 25000) * 0.6),
  status: "Active",
}));

const loanInstallments = loanManagement.map((l, i) => ({
  id: `INST-${l.empNo}`,
  empNo: l.empNo,
  name: l.name,
  installmentNo: `${i + 3} of 12`,
  amount: Math.round(l.amount / 12),
  dueDate: "2026-07-31",
  status: i % 4 === 0 ? "Overdue" : "Scheduled",
}));

const salaryAdvances = EMPLOYEES.slice(6, 10).map((e, i) => ({
  id: `ADV-${e.empNo}`,
  empNo: e.empNo,
  name: e.name,
  amount: 15000 + i * 5000,
  requestDate: "2026-07-05",
  recoveryMonth: "July 2026",
  status: i % 2 === 0 ? "Approved" : "Pending",
}));

// ---------------------------------------------------------------------------
// 7. Payroll Processing (driven mostly by local wizard state, this backs
//    the "preview" step)
// ---------------------------------------------------------------------------
const payrollPreview = employeeSalary.slice(0, 15).map((e) => {
  const gross = e.basic + e.allowances;
  const epf = Math.round(e.basic * 0.08);
  const paye = gross > 150000 ? Math.round(gross * 0.06) : 0;
  const net = gross - epf - paye;
  return { ...e, gross, epf, paye, net };
});

// ---------------------------------------------------------------------------
// 8. Payroll Approval
// ---------------------------------------------------------------------------
const pendingPayroll = [
  { id: "PA-1", batch: "July 2026 Monthly Batch", employeeCount: EMPLOYEES.length, netAmount: payrollPreview.reduce((s, r) => s + r.net, 0), submittedBy: "Payroll Admin", submittedOn: "2026-07-28", status: "Pending" },
  { id: "PA-2", batch: "July 2026 Daily Wages Batch", employeeCount: 6, netAmount: 252000, submittedBy: "Payroll Admin", submittedOn: "2026-07-28", status: "Pending" },
];

const approvalHistory = [
  { id: "AH-1", batch: "June 2026 Monthly Batch", action: "Approved", approvedBy: "HR Manager", date: "2026-06-29" },
  { id: "AH-2", batch: "May 2026 Monthly Batch", action: "Approved", approvedBy: "HR Manager", date: "2026-05-29" },
  { id: "AH-3", batch: "April 2026 Daily Wages Batch", action: "Rejected", approvedBy: "HR Manager", date: "2026-04-28" },
];

// ---------------------------------------------------------------------------
// 9. Payments
// ---------------------------------------------------------------------------
const bankTransfer = [
  { id: "BT-1", bank: "National Savings Bank", employeeCount: 18, amount: 1520000, status: "Pending" },
  { id: "BT-2", bank: "Bank of Ceylon", employeeCount: 22, amount: 1980000, status: "Pending" },
  { id: "BT-3", bank: "Commercial Bank", employeeCount: 9, amount: 745000, status: "Generated" },
];

const bankFileGeneration = bankTransfer.map((b) => ({
  ...b,
  id: `FILE-${b.id}`,
  fileName: `${b.bank.replace(/\s+/g, "_")}_2026_07.csv`,
  generatedOn: "2026-08-01",
}));

const paymentConfirmation = EMPLOYEES.slice(0, 10).map((e) => ({
  id: `PAY-${e.empNo}`,
  empNo: e.empNo,
  name: e.name,
  bank: e.bankName,
  accountNumber: e.accountNumber,
  amount: employeeBasic(e),
  status: "Confirmed",
}));

// ---------------------------------------------------------------------------
// 10. Payslips
// ---------------------------------------------------------------------------
const payslips = payrollPreview.map((p) => ({
  ...p,
  id: `PS-${p.empNo}`,
  period: "July 2026",
  emailStatus: "Not Sent",
}));

const payslipHistory = EMPLOYEES.slice(0, 8).map((e) => ({
  id: `HIST-PS-${e.empNo}`,
  empNo: e.empNo,
  name: e.name,
  period: "June 2026",
  net: employeeBasic(e),
  downloadedOn: "2026-07-06",
}));

// ---------------------------------------------------------------------------
// 11. Finance Integration
// ---------------------------------------------------------------------------
const payrollJournal = [
  { id: "PJ-1", account: "5010 - Salaries & Wages", debit: 2450000, credit: 0, period: "July 2026" },
  { id: "PJ-2", account: "5011 - Staff Allowances", debit: 367500, credit: 0, period: "July 2026" },
  { id: "PJ-3", account: "2021 - EPF Payable", debit: 0, credit: 196000, period: "July 2026" },
  { id: "PJ-4", account: "2023 - PAYE Payable", debit: 0, credit: 84500, period: "July 2026" },
  { id: "PJ-5", account: "2010 - Salaries Payable", debit: 0, credit: 2537000, period: "July 2026" },
];

const journalPosting = [
  { id: "JPO-1", batch: "June 2026 Monthly Batch", postedOn: "2026-07-01", postedBy: "Finance Officer", status: "Posted" },
  { id: "JPO-2", batch: "May 2026 Monthly Batch", postedOn: "2026-06-01", postedBy: "Finance Officer", status: "Posted" },
];

const exportToFinance = [
  { id: "EXP-1", batch: "June 2026 Monthly Batch", format: "GL Export (CSV)", exportedOn: "2026-07-01", status: "Completed" },
  { id: "EXP-2", batch: "May 2026 Monthly Batch", format: "GL Export (CSV)", exportedOn: "2026-06-01", status: "Completed" },
];

// ---------------------------------------------------------------------------
// 12. Reports catalogue (each entry maps to one of the arrays above so the
//     Reports screen can render a real preview table per report)
// ---------------------------------------------------------------------------
const reportCatalogue = [
  { id: "payroll-register", name: "Payroll Register", description: "Full payroll run listing for the selected period.", entityKey: "payrollPreview" },
  { id: "payroll-summary", name: "Payroll Summary", description: "Gross, deductions and net totals by period.", entityKey: "payrollPreview" },
  { id: "earnings-report", name: "Earnings Report", description: "Breakdown of earning components paid out.", entityKey: "payrollComponents" },
  { id: "deductions-report", name: "Deductions Report", description: "Breakdown of deduction components applied.", entityKey: "payrollComponents" },
  { id: "epf-report", name: "EPF Report", description: "Employee and employer EPF contributions.", entityKey: "epfEtfConfiguration" },
  { id: "etf-report", name: "ETF Report", description: "Employer ETF contributions.", entityKey: "epfEtfConfiguration" },
  { id: "paye-report", name: "PAYE Report", description: "Income tax withheld per employee.", entityKey: "taxConfiguration" },
  { id: "bank-transfer-report", name: "Bank Transfer Report", description: "Net pay grouped by receiving bank.", entityKey: "bankTransfer" },
  { id: "overtime-report", name: "Overtime Report", description: "Overtime hours and amounts by department.", entityKey: "overtimeSummary" },
  { id: "loan-report", name: "Loan Report", description: "Outstanding staff loan balances.", entityKey: "loanManagement" },
  { id: "salary-component-report", name: "Salary Component Report", description: "Usage of each salary component across grades.", entityKey: "payrollComponents" },
  { id: "payroll-cost-analysis", name: "Payroll Cost Analysis", description: "Cost trend across recent periods.", entityKey: "payrollPeriods" },
  { id: "department-wise-payroll", name: "Department-wise Payroll", description: "Net payroll cost grouped by department.", entityKey: "overtimeSummary" },
  { id: "employee-payroll-history", name: "Employee Payroll History", description: "Historical payslip records per employee.", entityKey: "payslipHistory" },
];

// ---------------------------------------------------------------------------
// 13. Utilities
// ---------------------------------------------------------------------------
const auditLogs = [
  { id: "AUD-1", action: "Payroll Batch Approved", performedBy: "HR Manager", timestamp: "2026-07-15 14:22", module: "Payroll Approval" },
  { id: "AUD-2", action: "GL Mapping Updated", performedBy: "Finance Officer", timestamp: "2026-07-14 09:05", module: "Finance Integration" },
  { id: "AUD-3", action: "Salary Component Added", performedBy: "Payroll Admin", timestamp: "2026-07-12 11:40", module: "Master File Maintenance" },
  { id: "AUD-4", action: "Payroll Reprocessed", performedBy: "Payroll Admin", timestamp: "2026-07-10 16:12", module: "Utilities" },
];

const importExportLogs = [
  { id: "IE-1", type: "Import", target: "Salary Components", fileName: "salary_components_july.xlsx", status: "Completed", date: "2026-07-01" },
  { id: "IE-2", type: "Import", target: "Overtime", fileName: "overtime_july.xlsx", status: "Completed", date: "2026-07-20" },
  { id: "IE-3", type: "Export", target: "Payroll Data", fileName: "payroll_export_june.csv", status: "Completed", date: "2026-07-01" },
];

export const PAYROLL_MOCK_DATA = {
  payrollPeriods,
  payrollComponents,
  salaryStructures,
  salaryComponents,
  glMapping,
  taxConfiguration,
  epfEtfConfiguration,
  bankConfiguration,

  employeeSalary,
  salaryRevision,
  incrementHistory,

  batchManagement,
  batchEmployeeSelection,
  batchApproval,

  overtimeEntry,
  overtimeApproval,
  overtimeSummary,

  loanManagement,
  loanInstallments,
  salaryAdvances,

  payrollPreview,

  pendingPayroll,
  approvalHistory,

  bankTransfer,
  bankFileGeneration,
  paymentConfirmation,

  payslips,
  payslipHistory,

  payrollJournal,
  journalPosting,
  exportToFinance,

  auditLogs,
  importExportLogs,
};

export const PAYROLL_REPORT_CATALOGUE = reportCatalogue;
