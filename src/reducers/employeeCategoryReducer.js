import {
  EMP_CATEGORY_LIST_REQUEST,
  EMP_CATEGORY_LIST_SUCCESS,
  EMP_CATEGORY_LIST_FAIL,
  EMP_CATEGORY_ADD_REQUEST,
  EMP_CATEGORY_ADD_SUCCESS,
  EMP_CATEGORY_ADD_FAIL,
  EMP_CATEGORY_UPDATE_REQUEST,
  EMP_CATEGORY_UPDATE_SUCCESS,
  EMP_CATEGORY_UPDATE_FAIL,
} from "../constants/employeeCategoryConstants";

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const employeeCategoryReducer = (state = initialState, action) => {
  switch (action.type) {
    case EMP_CATEGORY_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case EMP_CATEGORY_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case EMP_CATEGORY_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case EMP_CATEGORY_ADD_REQUEST:
    case EMP_CATEGORY_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case EMP_CATEGORY_ADD_SUCCESS:
    case EMP_CATEGORY_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case EMP_CATEGORY_ADD_FAIL:
    case EMP_CATEGORY_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default employeeCategoryReducer;
