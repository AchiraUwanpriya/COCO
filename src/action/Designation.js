import {
  DESIGNATION_LIST_REQUEST,
  DESIGNATION_LIST_SUCCESS,
  DESIGNATION_LIST_FAIL,
  DESIGNATION_ADD_REQUEST,
  DESIGNATION_ADD_SUCCESS,
  DESIGNATION_ADD_FAIL,
  DESIGNATION_UPDATE_REQUEST,
  DESIGNATION_UPDATE_SUCCESS,
  DESIGNATION_UPDATE_FAIL,
} from "../constants/designationConstants";
import DesignationService from "../service/DesignationService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getDesignationList = () => async (dispatch) => {
  dispatch({ type: DESIGNATION_LIST_REQUEST });
  return await DesignationService.GetDesignationList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: DESIGNATION_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: DESIGNATION_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addDesignation = (payload) => async (dispatch) => {
  dispatch({ type: DESIGNATION_ADD_REQUEST });
  return await DesignationService.AddDesignation(payload).then(
    (data) => {
      dispatch({
        type: DESIGNATION_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: DESIGNATION_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const updateDesignation = (payload) => async (dispatch) => {
  dispatch({ type: DESIGNATION_UPDATE_REQUEST });
  return await DesignationService.UpdateDesignation(payload).then(
    (data) => {
      dispatch({
        type: DESIGNATION_UPDATE_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: DESIGNATION_UPDATE_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
