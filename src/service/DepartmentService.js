import axios from "axios";

// GET GetDepartments -> list of Department records
const GetDepartmentList = async () => {
  return axios.get(`Department/GetDepartments`).then((response) => response);
};

// POST AddDepartment -> insert a new Department record (raw JSON body)
const AddDepartment = async (payload) => {
  const config = {
    method: "post",
    url: `Department/AddDepartment`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

// POST UpdateDepartment -> update an existing Department record (raw JSON body)
const UpdateDepartment = async (payload) => {
  const config = {
    method: "post",
    url: `Department/UpdateDepartment`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const departmentService = {
  GetDepartmentList,
  AddDepartment,
  UpdateDepartment,
};

export default departmentService;
