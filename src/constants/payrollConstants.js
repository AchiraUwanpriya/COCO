// Action types for the Payroll module. A single generic slice (see
// reducers/payrollReducer.js) handles every payroll entity (payroll
// components, periods, salary structures, batches, overtime, loans,
// payslips, etc.) keyed by `entityKey`, the same way the rest of the
// project pairs one constants file with one reducer per domain.
export const PAYROLL_LIST_REQUEST = "PAYROLL_LIST_REQUEST";
export const PAYROLL_LIST_SUCCESS = "PAYROLL_LIST_SUCCESS";
export const PAYROLL_LIST_FAIL = "PAYROLL_LIST_FAIL";

export const PAYROLL_SAVE_REQUEST = "PAYROLL_SAVE_REQUEST";
export const PAYROLL_SAVE_SUCCESS = "PAYROLL_SAVE_SUCCESS";
export const PAYROLL_SAVE_FAIL = "PAYROLL_SAVE_FAIL";

export const PAYROLL_REMOVE_SUCCESS = "PAYROLL_REMOVE_SUCCESS";
