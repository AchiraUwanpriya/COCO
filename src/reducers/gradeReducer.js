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

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const gradeReducer = (state = initialState, action) => {
  switch (action.type) {
    case GRADE_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case GRADE_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case GRADE_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case GRADE_ADD_REQUEST:
    case GRADE_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case GRADE_ADD_SUCCESS:
    case GRADE_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case GRADE_ADD_FAIL:
    case GRADE_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default gradeReducer;
