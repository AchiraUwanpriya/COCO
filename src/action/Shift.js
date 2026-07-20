import {
  SHIFT_LIST_REQUEST,
  SHIFT_LIST_SUCCESS,
  SHIFT_LIST_FAIL,
  SHIFT_ADD_REQUEST,
  SHIFT_ADD_SUCCESS,
  SHIFT_ADD_FAIL,
  SHIFT_UPDATE_REQUEST,
  SHIFT_UPDATE_SUCCESS,
  SHIFT_UPDATE_FAIL,
} from "../constants/shiftConstants";
import ShiftService from "../service/ShiftService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getShiftList = () => async (dispatch) => {
  dispatch({ type: SHIFT_LIST_REQUEST });
  return await ShiftService.GetShiftList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: SHIFT_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: SHIFT_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addShift = (payload) => async (dispatch) => {
  dispatch({ type: SHIFT_ADD_REQUEST });
  return await ShiftService.AddShift(payload).then(
    (data) => {
      dispatch({
        type: SHIFT_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: SHIFT_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const updateShift = (payload) => async (dispatch) => {
  dispatch({ type: SHIFT_UPDATE_REQUEST });
  return await ShiftService.UpdateShift(payload).then(
    (data) => {
      dispatch({
        type: SHIFT_UPDATE_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: SHIFT_UPDATE_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
