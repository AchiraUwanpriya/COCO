import {
  GRADE_LIST_REQUEST,
  GRADE_LIST_SUCCESS,
  GRADE_LIST_FAIL,
  GRADE_ADD_REQUEST,
  GRADE_ADD_SUCCESS,
  GRADE_ADD_FAIL,
  GRADE_UPDATE_REQUEST,
  GRADE_UPDATE_SUCCESS,
  GRADE_UPDATE_FAIL,
} from "../constants/gradeConstants";
import GradeService from "../service/GradeService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getGradeList = () => async (dispatch) => {
  dispatch({ type: GRADE_LIST_REQUEST });
  return await GradeService.GetGradeList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: GRADE_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: GRADE_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addGrade = (payload) => async (dispatch) => {
  dispatch({ type: GRADE_ADD_REQUEST });
  return await GradeService.AddGrade(payload).then(
    (data) => {
      dispatch({
        type: GRADE_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: GRADE_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const updateGrade = (payload) => async (dispatch) => {
  dispatch({ type: GRADE_UPDATE_REQUEST });
  return await GradeService.UpdateGrade(payload).then(
    (data) => {
      dispatch({
        type: GRADE_UPDATE_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: GRADE_UPDATE_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
