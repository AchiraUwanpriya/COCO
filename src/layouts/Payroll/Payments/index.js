import { Button } from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import DescriptionIcon from "@mui/icons-material/Description";
import VerifiedIcon from "@mui/icons-material/Verified";
import DownloadIcon from "@mui/icons-material/DownloadOutlined";
import { toast } from "react-toastify";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const BankTransferTab = () => {
  const { list, loading } = usePayrollEntity("bankTransfer");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["bank"]}
      searchPlaceholder="Search by bank..."
      columns={[
        { key: "bank", label: "Bank" },
        { key: "employeeCount", label: "Employees", align: "right" },
        { key: "amount", label: "Amount", align: "right", render: (r) => fmtRs(r.amount) },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const BankFileGenerationTab = () => {
  const { list, loading } = usePayrollEntity("bankFileGeneration");
  const notify = (name) => toast.info(`Downloading ${name} (demo).`, { autoClose: 2000 });
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["bank", "fileName"]}
      searchPlaceholder="Search bank files..."
      columns={[
        { key: "bank", label: "Bank" },
        { key: "fileName", label: "File Name" },
        { key: "generatedOn", label: "Generated On" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
        {
          key: "actions",
          label: "Actions",
          align: "center",
          render: (r) => (
            <Button size="small" startIcon={<DownloadIcon />} onClick={() => notify(r.fileName)} sx={{ textTransform: "none", color: PRIMARY }}>
              Download
            </Button>
          ),
        },
      ]}
    />
  );
};

const PaymentConfirmationTab = () => {
  const { list, loading } = usePayrollEntity("paymentConfirmation");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name", "bank"]}
      searchPlaceholder="Search payment confirmations..."
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "bank", label: "Bank" },
        { key: "accountNumber", label: "Account No." },
        { key: "amount", label: "Amount", align: "right", render: (r) => fmtRs(r.amount) },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const Payments = () => {
  const tabs = [
    { key: "transfer", label: "Bank Transfer", icon: <AccountBalanceIcon />, content: <BankTransferTab /> },
    { key: "file", label: "Bank File Generation", icon: <DescriptionIcon />, content: <BankFileGenerationTab /> },
    { key: "confirmation", label: "Salary Payment Confirmation", icon: <VerifiedIcon />, content: <PaymentConfirmationTab /> },
  ];

  return (
    <TabbedPage
      icon={<AccountBalanceIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Payments"
      subtitle="Generate bank transfer files and confirm salary payments."
      tabs={tabs}
    />
  );
};

export default Payments;
