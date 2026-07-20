import { BANK_BRANCH_LIST_FAIL, BANK_BRANCH_LIST_REQUEST, BANK_BRANCH_LIST_SUCCESS } from "../constants/bankBranchConstants";
import bankBranchService from "../service/BankBranchService";

const getErrorMessage = (error) => 
    (error.response && error.response.data && (error.response.data.Message || error.response.data.message)) ||
    error.message || error.toString();

export const getBankBranchList = () => async (dispatch) => {
    dispatch({ type: BANK_BRANCH_LIST_REQUEST });

    return await bankBranchService.getBankBranchList().then(
        (data) => {
            const list = (data.data && (data.data.ResultSet || data.data.resultSet)) || [];

            dispatch({
                type: BANK_BRANCH_LIST_SUCCESS,
                payload: { list },
            });

            return Promise.resolve(list);
        },
        (error) => {
            dispatch({
                type: BANK_BRANCH_LIST_FAIL,
                payload: { msg: getErrorMessage(error) },
            });

            return Promise.reject(error);
        }
    )
}