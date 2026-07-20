import {
  EMPLOYEE_LIST_REQUEST,
  EMPLOYEE_LIST_SUCCESS,
  EMPLOYEE_LIST_FAIL,
  EMPLOYEE_ADD_REQUEST,
  EMPLOYEE_ADD_SUCCESS,
  EMPLOYEE_ADD_FAIL,
  EMPLOYEE_UPDATE_REQUEST,
  EMPLOYEE_UPDATE_SUCCESS,
  EMPLOYEE_UPDATE_FAIL,
} from "../constants/employeeConstants";
import EmployeeService from "../service/EmployeeService";
import { buildAddressInsertPayload, buildAddressUpdatePayload, buildAllQualificationPayloads, buildCurrentAddressPayload, buildEmployeeInsertPayload, buildQualificationInsertPayload, buildQualificationPayloads, buildQualificationUpdatePayload, getEmployeeId } from "../utils/employeeInsertBuilder";
import employeeService from "../service/EmployeeService";
import { pick } from "../utils/masterDataUtils";
import { buildEmployeePayload } from "../utils/employeeMapper";
import { EMPLOYEE_DEFAULTS } from "../utils/employeeDefaults";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

// TEMP: AddEmployee current returns ResultSet: null, so it does not
// hand back the new employee's id. Until that is fixed, fall back to looking
// the employee up by service number right after inserting.
// This needs to beremove once AddEmployee returns the id directly
const SERVICE_NO_KEYS = ["HedServiceNo", "ServiceNo","hedServiceNo", "serviceNo", "HED_SERVICE_NO"];
const ID_KEYS = ["HedEmployeeId", "EmployeeId", "hedEmployeeId", "employeeId", "Id", "id", "HED_EMPLOYEE_ID"];

const dedupeByEmployeeId = (list) => {
  const seen = new Set();
  const result = [];
  for (const row of list) {
    const id = pick(row, ID_KEYS);
    const key = id ?? JSON.stringify(row); // fallback for rows with no id at all
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(row);
  } 

  return result;
}

const resolveEmployeeIdByServiceNo = async (serviceNo) => {
  if (!serviceNo) return null;

  try {
    const res = await EmployeeService.GetEmployeeList();
    const list = (res.data && (res.data.ResultSet || res.data.resultSet)) || [];
    const match = list.find((row) => String(pick(row, SERVICE_NO_KEYS)) === String(serviceNo));
    return match ? pick(match, ID_KEYS) : null;
  } catch (e) {
    return null;
  }
}

// export const getEmployeeList = () => async (dispatch) => {
//   dispatch({ type: EMPLOYEE_LIST_REQUEST });
//   return await EmployeeService.GetEmployeeList().then(
//     (data) => {
//       const list =
//         (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
//       dispatch({
//         type: EMPLOYEE_LIST_SUCCESS,
//         payload: { list },
//       });
//       return Promise.resolve(list);
//     },
//     (error) => {
//       dispatch({
//         type: EMPLOYEE_LIST_FAIL,
//         payload: { msg: getErrorMessage(error) },
//       });
//       return Promise.reject(error);
//     }
//   );
// };

// export const addEmployee = (payload) => async (dispatch) => {
//   dispatch({ type: EMPLOYEE_ADD_REQUEST });
//   return await EmployeeService.AddEmployee(payload).then(
//     (data) => {
//       dispatch({
//         type: EMPLOYEE_ADD_SUCCESS,
//         payload: { data: data.data },
//       });
//       return Promise.resolve(data.data);
//     },
//     (error) => {
//       dispatch({
//         type: EMPLOYEE_ADD_FAIL,
//         payload: { msg: getErrorMessage(error) },
//       });
//       return Promise.reject(error);
//     }
//   );
// };

/*
  Now we need to contact 3 different endpoints instead of 1
*/
export const getEmployeeList = () => async (dispatch) => {
  dispatch({ type: EMPLOYEE_LIST_REQUEST });

  try {
    const res = await EmployeeService.GetEmployeeList();
    const rawList = (res.data && (res.data.ResultSet || res.data.resultSet)) || [];
    const list = dedupeByEmployeeId(rawList);

    // Get the full sets of addresses and qualifications per employee
    const enriched = await Promise.all(
      list.map(async (row) => {
        const employeeId = pick(row, ID_KEYS);
        if (!employeeId) return row;

        const [addresses, qualifications] = await Promise.all([
          EmployeeService.GetEmployeeAddresses(employeeId).then(
            (r) => (r.data && (r.data.ResultSet || r.data.resultSet)) || [],
            () => []
          ),
          EmployeeService.GetEmployeeQualifications(employeeId).then(
            (r) => (r.data && (r.data.ResultSet || r.data.resultSet)) || [],
            () => []
          ),
        ]);

        return { ...row, _Addresses: addresses, _Qualifications: qualifications };
      })
    );

    dispatch({ type: EMPLOYEE_LIST_SUCCESS, payload: { list: enriched } });
    return Promise.resolve(enriched);
  } catch (error) {
    dispatch({ type: EMPLOYEE_LIST_FAIL, payload: { msg: getErrorMessage(error) } });
    return Promise.reject(error);
  }
}

/**
 * Multi-step insert: Add Employee, then (if we can resolve the new id) 
 * AddEmployeeAddress for current address, then AddEmployeeQualification for Professional and Technical
 */
export const addEmployee = (formValues) => async (dispatch) => {
  dispatch({ type: EMPLOYEE_ADD_REQUEST });

  const currentUser = formValues.currentUser;
  const warnings = [];

  try {
    const employeePayload = buildEmployeeInsertPayload(formValues, currentUser);
    const addRes = await employeeService.AddEmployee(employeePayload);

    let employeeId = getEmployeeId(addRes.data);
    if (!employeeId) {
      employeeId = await resolveEmployeeIdByServiceNo(formValues.serviceNo);
    }

    if (!employeeId) {
      warnings.push(
        "Employee was created, but the current address and additonal qualifications cannot be inserted because the new emp Id could not be inserted."
      );
      dispatch({ type: EMPLOYEE_ADD_SUCCESS, payload: { data: addRes.data } });
      return Promise.resolve({ data: addRes.data, employeeId: null, warnings });
    }

    if (formValues.currentAddressLine1 || formValues.currentAddressCity) {
      try {
        const currentAddressPayload = buildCurrentAddressPayload(employeeId, formValues, currentUser);
        await EmployeeService.AddEmployeeAddress(currentAddressPayload);
      } catch (addrErr) {
        warnings.push("Employee was created, but saving the current address failed: " + getErrorMessage(addrErr));
      }
    }

    const qualificationPayloads = buildQualificationPayloads(employeeId, formValues, currentUser);
    for (const qualification of qualificationPayloads) {
      try {
        await EmployeeService.AddEmployeeQualification(qualification);
      } catch (qualErr) {
        warnings.push(`Employee was created, but saving ${qualification.p_heqQualificationName} failed: ` + getErrorMessage(qualErr));
      }
    }

    dispatch({ type: EMPLOYEE_ADD_SUCCESS, payload: { data: addRes.data, employeeId } });
    return Promise.resolve({ data: addRes.data, employeeId, warnings });
  } catch (error) {
    dispatch({ type: EMPLOYEE_ADD_FAIL, payload: { msg: getErrorMessage(error) } });
    return Promise.reject(error);
  }
};

// export const updateEmployee = (payload) => async (dispatch) => {
//   dispatch({ type: EMPLOYEE_UPDATE_REQUEST });
//   return await EmployeeService.UpdateEmployee(payload).then(
//     (data) => {
//       dispatch({
//         type: EMPLOYEE_UPDATE_SUCCESS,
//         payload: { data: data.data },
//       });
//       return Promise.resolve(data.data);
//     },
//     (error) => {
//       dispatch({
//         type: EMPLOYEE_UPDATE_FAIL,
//         payload: { msg: getErrorMessage(error) },
//       });
//       return Promise.reject(error);
//     }
//   );
// };


/**
 * Multi-step update
 */
export const updateEmployee = (formValues, employeeId) => async (dispatch) => {
  dispatch({ type: EMPLOYEE_UPDATE_REQUEST });

  const currentUser = formValues.currentUser;
  const warnings = [];

  try {
    const payload = buildEmployeePayload(formValues, { isUpdate: true, employeeId, currentUser });
    const updateRes = await EmployeeService.UpdateEmployee(payload);

    // --- Permanent address: update in place if we have an id, else insert ---
    try {
      if (formValues.permanentAddressId) {
        const addrPayload = buildAddressUpdatePayload(formValues.permanentAddressId, "P", formValues, currentUser);
        await EmployeeService.UpdateEmployeeAddress(addrPayload);
      } else if (formValues.permanentAddressLine1 || formValues.permanentAddressCity) {
        const addrPayload = buildAddressInsertPayload(employeeId, "P", formValues, currentUser);
        await EmployeeService.AddEmployeeAddress(addrPayload);
      }
    } catch (addrErr) {
      warnings.push("Employee was updated, but saving the permanent address failed: " + getErrorMessage(addrErr));
    }

    // --- Current Address ---
    try {
      if (formValues.currentAddressId) {
        const addrPayload = buildAddressUpdatePayload(formValues.currentAddressId, "C", formValues, currentUser);
        await EmployeeService.UpdateEmployeeAddress(addrPayload);
      } else if (formValues.currentAddressLine1 || formValues.currentAddressCity) {
        const addrPayload = buildCurrentAddressPayload(employeeId, formValues, currentUser);
        await EmployeeService.AddEmployeeAddress(addrPayload);
      }
    } catch (addrErr) {
      warnings.push("Employee was updated, but saving the current address failed: " + getErrorMessage(addrErr));
    }

    // --- Qualifications: update in place per type if we have an id, else insert ---
    const qualificationTypes = [
      { idField: "nonTechnicalQualificationId", nameField: "nonTechnicalQualification", typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.NON_TECHNICAL },
      { idField: "professionalQualificationId", nameField: "professionalQualification", typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.PROFESSIONAL },
      { idField: "technicalQualificationId", nameField: "technicalQualification", typeId: EMPLOYEE_DEFAULTS.QUALIFICATION_TYPES.TECHNICAL },
    ];

    for (const q of qualificationTypes) {
      const name = (formValues[q.nameField] || "").trim();
      const id = formValues[q.idField];
      if (!name) continue; // nothing to save for this type

      try {
        if (id) {
          await EmployeeService.UpdateEmployeeEdu(buildQualificationUpdatePayload(id, q.typeId, name, currentUser));
        } else {
          await EmployeeService.AddEmployeeQualification(buildQualificationInsertPayload(employeeId, q.typeId, name, currentUser));
        }
      } catch (qualErr) {
        warnings.push(`Employee was updated, but saving ${name} failed: ` + getErrorMessage(qualErr));
      }
    }

    dispatch({ type: EMPLOYEE_UPDATE_SUCCESS, payload: { data: updateRes.data } });
    return Promise.resolve({ data: updateRes.data, warnings });
  } catch (error) {
    dispatch({ type: EMPLOYEE_UPDATE_FAIL, payload: { msg: getErrorMessage(error) } });
    return Promise.reject(error)
  }
}