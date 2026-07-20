import {
  DEPARTMENT_LIST_REQUEST,
  DEPARTMENT_LIST_SUCCESS,
  DEPARTMENT_LIST_FAIL,
  DEPARTMENT_ADD_REQUEST,
  DEPARTMENT_ADD_SUCCESS,
  DEPARTMENT_ADD_FAIL,
  DEPARTMENT_UPDATE_REQUEST,
  DEPARTMENT_UPDATE_SUCCESS,
  DEPARTMENT_UPDATE_FAIL,
} from "../constants/departmentConstants";

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const departmentReducer = (state = initialState, action) => {
  switch (action.type) {
    case DEPARTMENT_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case DEPARTMENT_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case DEPARTMENT_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case DEPARTMENT_ADD_REQUEST:
    case DEPARTMENT_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case DEPARTMENT_ADD_SUCCESS:
    case DEPARTMENT_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case DEPARTMENT_ADD_FAIL:
    case DEPARTMENT_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default departmentReducer;
