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

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const shiftReducer = (state = initialState, action) => {
  switch (action.type) {
    case SHIFT_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case SHIFT_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case SHIFT_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case SHIFT_ADD_REQUEST:
    case SHIFT_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case SHIFT_ADD_SUCCESS:
    case SHIFT_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case SHIFT_ADD_FAIL:
    case SHIFT_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default shiftReducer;
