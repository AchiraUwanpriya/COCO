import {
  EMP_CATEGORY_LIST_REQUEST,
  EMP_CATEGORY_LIST_SUCCESS,
  EMP_CATEGORY_LIST_FAIL,
  EMP_CATEGORY_ADD_REQUEST,
  EMP_CATEGORY_ADD_SUCCESS,
  EMP_CATEGORY_ADD_FAIL,
  EMP_CATEGORY_UPDATE_REQUEST,
  EMP_CATEGORY_UPDATE_SUCCESS,
  EMP_CATEGORY_UPDATE_FAIL,
} from "../constants/employeeCategoryConstants";
import EmployeeCategoryService from "../service/EmployeeCategoryService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getEmployeeCategoryList = () => async (dispatch) => {
  dispatch({ type: EMP_CATEGORY_LIST_REQUEST });
  return await EmployeeCategoryService.GetEmployeeCategoryList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: EMP_CATEGORY_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: EMP_CATEGORY_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addEmployeeCategory = (payload) => async (dispatch) => {
  dispatch({ type: EMP_CATEGORY_ADD_REQUEST });
  return await EmployeeCategoryService.AddEmployeeCategory(payload).then(
    (data) => {
      dispatch({
        type: EMP_CATEGORY_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: EMP_CATEGORY_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const updateEmployeeCategory = (payload) => async (dispatch) => {
  dispatch({ type: EMP_CATEGORY_UPDATE_REQUEST });
  return await EmployeeCategoryService.UpdateEmployeeCategory(payload).then(
    (data) => {
      dispatch({
        type: EMP_CATEGORY_UPDATE_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: EMP_CATEGORY_UPDATE_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
