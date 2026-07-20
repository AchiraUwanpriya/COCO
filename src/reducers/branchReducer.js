import {
  BRANCH_LIST_REQUEST,
  BRANCH_LIST_SUCCESS,
  BRANCH_LIST_FAIL,
  BRANCH_ADD_REQUEST,
  BRANCH_ADD_SUCCESS,
  BRANCH_ADD_FAIL,
} from "../constants/branchConstants";

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const branchReducer = (state = initialState, action) => {
  switch (action.type) {
    case BRANCH_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case BRANCH_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case BRANCH_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case BRANCH_ADD_REQUEST:
      return { ...state, saving: true, msg: null };
    case BRANCH_ADD_SUCCESS:
      return { ...state, saving: false, msg: null };
    case BRANCH_ADD_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default branchReducer;
