import axios from "axios";

// GET GetEmployees -> list of Employee records
const GetEmployeeList = async () => {
  return axios.get(`EMP/GetEmployees`).then((response) => response);
};

// GetEmployeeAddressByEmpId -> list of employee addresses
const GetEmployeeAddresses = async (employeeId) => {
  return axios.get(`EMP/GetAddressEmployeebyID`, {
    params: {
      p_hedEmployeeId: employeeId
    }
  })
  .then((response) => response);
};

const GetEmployeeQualifications = async (employeeId) => {
  return axios.get(`EMP/GetEduEmployeebyID`, {
    params: {
      p_hedEmployeeId: employeeId
    }
  })
  .then((response) => response);
};

// POST AddEmployee -> insert a new Employee record (raw JSON body)
const AddEmployee = async (payload) => {
  console.log("Data being submitted to addEmployee: ", payload);
  const config = {
    method: "post",
    url: `EMP/AddEmployee`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};


const AddEmployeeAddress = (params) =>
  axios.post(`EMP/AddEmployeeAddress`, null, { params }).then((res) => res);

const AddEmployeeQualification = (payload) =>
  axios
    .request({
      method: "post",
      url: "EMP/AddEmployeeEducation",
      headers: { "Content-Type": "application/json" },
      data: payload,
    })
    .then((res) => res);

// POST UpdateEmployee -> update an existing Employee record (raw JSON body)
const UpdateEmployee = async (payload) => {
  const config = {
    method: "post",
    url: `EMP/UpdateEmployee`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const UpdateEmployeeAddress = (params) => 
    axios.post(`EMP/UpdateEmployeeAddress`, null, { params }).then((res) => res);

const UpdateEmployeeEdu = (params) => 
    axios.post(`EMP/UpdateEmployeeEdu`, null, { params }).then((res) => res);

const employeeService = {
  GetEmployeeList,
  AddEmployee,
  UpdateEmployee,
  AddEmployeeAddress,
  AddEmployeeQualification,
  GetEmployeeAddresses,
  GetEmployeeQualifications,
  UpdateEmployeeAddress,
  UpdateEmployeeEdu,
};

export default employeeService;
