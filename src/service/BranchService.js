import axios from "axios";

// GET GetAllBranch -> list of all bank branches
const GetBranchList = async () => {
  return axios.get(`BankDetails/GetAllBranch`).then((response) => response);
};

// POST AddBranch -> insert a new branch (raw JSON body, same pattern as AddBank/AddDepartment/etc.)
const AddBranch = async (payload) => {
  const config = {
    method: "post",
    url: `BankDetails/AddBranch`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const branchService = {
  GetBranchList,
  AddBranch,
};

export default branchService;
