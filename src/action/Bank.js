import {
  BANK_LIST_REQUEST,
  BANK_LIST_SUCCESS,
  BANK_LIST_FAIL,
  BANK_ADD_REQUEST,
  BANK_ADD_SUCCESS,
  BANK_ADD_FAIL,
  BANK_UPDATE_REQUEST,
  BANK_UPDATE_SUCCESS,
  BANK_UPDATE_FAIL,
} from "../constants/bankConstants";
import BankService from "../service/BankService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getBankList = () => async (dispatch) => {
  dispatch({ type: BANK_LIST_REQUEST });
  return await BankService.GetBankList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: BANK_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: BANK_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addBank = (payload) => async (dispatch) => {
  dispatch({ type: BANK_ADD_REQUEST });
  return await BankService.AddBank(payload).then(
    (data) => {
      dispatch({
        type: BANK_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: BANK_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const updateBank = (payload) => async (dispatch) => {
  dispatch({ type: BANK_UPDATE_REQUEST });
  return await BankService.UpdateBank(payload).then(
    (data) => {
      dispatch({
        type: BANK_UPDATE_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: BANK_UPDATE_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
