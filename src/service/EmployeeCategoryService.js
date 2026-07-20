import axios from "axios";

// GET GetEmployeeCategories -> list of EmployeeCategory records
const GetEmployeeCategoryList = async () => {
  return axios.get(`EmployeeCategory/GetEmployeeCategories`).then((response) => response);
};

// POST AddEmployeeCategory -> insert a new EmployeeCategory record (raw JSON body)
const AddEmployeeCategory = async (payload) => {
  const config = {
    method: "post",
    url: `EmployeeCategory/AddEmployeeCategory`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

// POST UpdateEmployeeCategory -> update an existing EmployeeCategory record (raw JSON body)
const UpdateEmployeeCategory = async (payload) => {
  const config = {
    method: "post",
    url: `EmployeeCategory/UpdateEmployeeCategory`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const employeeCategoryService = {
  GetEmployeeCategoryList,
  AddEmployeeCategory,
  UpdateEmployeeCategory,
};

export default employeeCategoryService;
