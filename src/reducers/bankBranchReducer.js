import { BANK_BRANCH_LIST_FAIL, BANK_BRANCH_LIST_REQUEST, BANK_BRANCH_LIST_SUCCESS } from "../constants/bankBranchConstants";

const initialState = {
    list: [],
    loading: false,
    msg: null,
};

const bankBranchReducer = (state = initialState, action) => {
    switch (action.type) {
        case BANK_BRANCH_LIST_REQUEST:
            return {
                ...state,
                loading: true,
                msg: null,
            };

        case BANK_BRANCH_LIST_SUCCESS:
            return {
                ...state,
                loading: false,
                list: action.payload.list,
            };

        case BANK_BRANCH_LIST_FAIL:
            return {
                ...state,
                loading: false,
                msg: action.payload.msg,
            }

        default:
            return state;
    }
};

export default bankBranchReducer;