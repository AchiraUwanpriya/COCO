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

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const bankReducer = (state = initialState, action) => {
  switch (action.type) {
    case BANK_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case BANK_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case BANK_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case BANK_ADD_REQUEST:
    case BANK_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case BANK_ADD_SUCCESS:
    case BANK_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case BANK_ADD_FAIL:
    case BANK_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default bankReducer;
