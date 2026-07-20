import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getPayrollEntityList,
  savePayrollEntity,
  removePayrollEntity,
} from "../action/Payroll";

/**
 * Wires a Payroll screen to one entity in state.payroll.entities[entityKey].
 * Loads the list on mount and exposes save/remove helpers, mirroring how
 * the HR pages use getXList()/addX()/updateX() from ../action/*.
 */
const usePayrollEntity = (entityKey) => {
  const dispatch = useDispatch();
  const entity = useSelector(
    (state) =>
      (state.payroll && state.payroll.entities[entityKey]) || {
        list: [],
        loading: false,
        saving: false,
        msg: null,
      }
  );

  useEffect(() => {
    dispatch(getPayrollEntityList(entityKey));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entityKey]);

  return {
    list: entity.list,
    loading: entity.loading,
    saving: entity.saving,
    msg: entity.msg,
    save: (record, isEdit) => dispatch(savePayrollEntity(entityKey, record, isEdit)),
    remove: (id) => dispatch(removePayrollEntity(entityKey, id)),
  };
};

export default usePayrollEntity;
