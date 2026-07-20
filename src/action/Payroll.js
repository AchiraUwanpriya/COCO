import {
  PAYROLL_LIST_REQUEST,
  PAYROLL_LIST_SUCCESS,
  PAYROLL_LIST_FAIL,
  PAYROLL_SAVE_REQUEST,
  PAYROLL_SAVE_SUCCESS,
  PAYROLL_SAVE_FAIL,
  PAYROLL_REMOVE_SUCCESS,
} from "../constants/payrollConstants";
import { PAYROLL_MOCK_DATA } from "../data/payrollMockData";

// Simulated network latency so loading states behave the same way they
// will once these dispatch real Payroll service calls.
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

// Loads a payroll entity's list into state.payroll.entities[entityKey].
// Swap the mock lookup below for a real PayrollService call per entity
// once the backend exists — dispatch shape and reducer stay the same.
export const getPayrollEntityList = (entityKey) => async (dispatch) => {
  dispatch({ type: PAYROLL_LIST_REQUEST, payload: { entityKey } });
  try {
    await delay();
    const list = PAYROLL_MOCK_DATA[entityKey] || [];
    dispatch({ type: PAYROLL_LIST_SUCCESS, payload: { entityKey, list } });
    return list;
  } catch (error) {
    dispatch({
      type: PAYROLL_LIST_FAIL,
      payload: { entityKey, msg: error.message || error.toString() },
    });
    throw error;
  }
};

// Adds (isEdit=false) or updates (isEdit=true) a single record for an entity.
export const savePayrollEntity = (entityKey, record, isEdit = false) => async (
  dispatch
) => {
  dispatch({ type: PAYROLL_SAVE_REQUEST, payload: { entityKey } });
  try {
    await delay(250);
    dispatch({
      type: PAYROLL_SAVE_SUCCESS,
      payload: { entityKey, record, isEdit },
    });
    return record;
  } catch (error) {
    dispatch({
      type: PAYROLL_SAVE_FAIL,
      payload: { entityKey, msg: error.message || error.toString() },
    });
    throw error;
  }
};

export const removePayrollEntity = (entityKey, id) => (dispatch) => {
  dispatch({ type: PAYROLL_REMOVE_SUCCESS, payload: { entityKey, id } });
};
