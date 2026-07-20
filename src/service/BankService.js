import axios from "axios";

// GET GetBanks -> list of Bank records
const GetBankList = async () => {
  return axios.get(`BankDetails/GetBanks`).then((response) => response);
};

// POST AddBank -> insert a new Bank record (raw JSON body)
const AddBank = async (payload) => {
  const config = {
    method: "post",
    url: `BankDetails/AddBank`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

// POST UpdateBank -> update an existing Bank record (raw JSON body)
const UpdateBank = async (payload) => {
  const config = {
    method: "post",
    url: `BankDetails/UpdateBank`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const bankService = {
  GetBankList,
  AddBank,
  UpdateBank,
};

export default bankService;
