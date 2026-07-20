import {
  PAYROLL_LIST_REQUEST,
  PAYROLL_LIST_SUCCESS,
  PAYROLL_LIST_FAIL,
  PAYROLL_SAVE_REQUEST,
  PAYROLL_SAVE_SUCCESS,
  PAYROLL_SAVE_FAIL,
  PAYROLL_REMOVE_SUCCESS,
} from "../constants/payrollConstants";

// state.payroll.entities[entityKey] = { list, loading, saving, msg }
const initialState = { entities: {} };

const emptyEntity = { list: [], loading: false, saving: false, msg: null };

const getEntity = (state, key) => state.entities[key] || emptyEntity;

const setEntity = (state, key, patch) => ({
  ...state,
  entities: {
    ...state.entities,
    [key]: { ...getEntity(state, key), ...patch },
  },
});

const payrollReducer = (state = initialState, action) => {
  const entityKey = action.payload && action.payload.entityKey;

  switch (action.type) {
    case PAYROLL_LIST_REQUEST:
      return setEntity(state, entityKey, { loading: true, msg: null });

    case PAYROLL_LIST_SUCCESS:
      return setEntity(state, entityKey, {
        loading: false,
        list: action.payload.list,
      });

    case PAYROLL_LIST_FAIL:
      return setEntity(state, entityKey, {
        loading: false,
        msg: action.payload.msg,
      });

    case PAYROLL_SAVE_REQUEST:
      return setEntity(state, entityKey, { saving: true, msg: null });

    case PAYROLL_SAVE_SUCCESS: {
      const entity = getEntity(state, entityKey);
      const { record, isEdit } = action.payload;
      const list = isEdit
        ? entity.list.map((row) =>
            row.id === record.id ? { ...row, ...record } : row
          )
        : [{ ...record, id: record.id || `${entityKey}-${Date.now()}` }, ...entity.list];
      return setEntity(state, entityKey, { saving: false, list });
    }

    case PAYROLL_SAVE_FAIL:
      return setEntity(state, entityKey, {
        saving: false,
        msg: action.payload.msg,
      });

    case PAYROLL_REMOVE_SUCCESS: {
      const entity = getEntity(state, entityKey);
      return setEntity(state, entityKey, {
        list: entity.list.filter((row) => row.id !== action.payload.id),
      });
    }

    default:
      return state;
  }
};

export default payrollReducer;
