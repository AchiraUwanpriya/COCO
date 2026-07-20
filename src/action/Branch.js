import {
  BRANCH_LIST_REQUEST,
  BRANCH_LIST_SUCCESS,
  BRANCH_LIST_FAIL,
  BRANCH_ADD_REQUEST,
  BRANCH_ADD_SUCCESS,
  BRANCH_ADD_FAIL,
} from "../constants/branchConstants";
import BranchService from "../service/BranchService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getBranchList = () => async (dispatch) => {
  dispatch({ type: BRANCH_LIST_REQUEST });
  return await BranchService.GetBranchList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: BRANCH_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: BRANCH_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addBranch = (payload) => async (dispatch) => {
  dispatch({ type: BRANCH_ADD_REQUEST });
  return await BranchService.AddBranch(payload).then(
    (data) => {
      dispatch({
        type: BRANCH_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: BRANCH_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
