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

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const designationReducer = (state = initialState, action) => {
  switch (action.type) {
    case DESIGNATION_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case DESIGNATION_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case DESIGNATION_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case DESIGNATION_ADD_REQUEST:
    case DESIGNATION_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case DESIGNATION_ADD_SUCCESS:
    case DESIGNATION_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case DESIGNATION_ADD_FAIL:
    case DESIGNATION_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default designationReducer;
