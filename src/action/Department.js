import {
  DEPARTMENT_LIST_REQUEST,
  DEPARTMENT_LIST_SUCCESS,
  DEPARTMENT_LIST_FAIL,
  DEPARTMENT_ADD_REQUEST,
  DEPARTMENT_ADD_SUCCESS,
  DEPARTMENT_ADD_FAIL,
  DEPARTMENT_UPDATE_REQUEST,
  DEPARTMENT_UPDATE_SUCCESS,
  DEPARTMENT_UPDATE_FAIL,
} from "../constants/departmentConstants";
import DepartmentService from "../service/DepartmentService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getDepartmentList = () => async (dispatch) => {
  dispatch({ type: DEPARTMENT_LIST_REQUEST });
  return await DepartmentService.GetDepartmentList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: DEPARTMENT_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: DEPARTMENT_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addDepartment = (payload) => async (dispatch) => {
  dispatch({ type: DEPARTMENT_ADD_REQUEST });
  return await DepartmentService.AddDepartment(payload).then(
    (data) => {
      dispatch({
        type: DEPARTMENT_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: DEPARTMENT_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const updateDepartment = (payload) => async (dispatch) => {
  dispatch({ type: DEPARTMENT_UPDATE_REQUEST });
  return await DepartmentService.UpdateDepartment(payload).then(
    (data) => {
      dispatch({
        type: DEPARTMENT_UPDATE_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: DEPARTMENT_UPDATE_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
