import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import PaymentsIcon from "@mui/icons-material/Payments";
import SavingsIcon from "@mui/icons-material/Savings";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const LoanManagementTab = () => {
  const { list, loading } = usePayrollEntity("loanManagement");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name", "loanType"]}
      searchPlaceholder="Search loans..."
      onAdd={{ label: "New Loan" }}
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "loanType", label: "Loan Type" },
        { key: "amount", label: "Loan Amount", align: "right", render: (r) => fmtRs(r.amount) },
        { key: "installments", label: "Installments", align: "right" },
        { key: "balance", label: "Balance", align: "right", render: (r) => fmtRs(r.balance) },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const LoanInstallmentsTab = () => {
  const { list, loading } = usePayrollEntity("loanInstallments");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name"]}
      searchPlaceholder="Search installments..."
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "installmentNo", label: "Installment" },
        { key: "amount", label: "Amount", align: "right", render: (r) => fmtRs(r.amount) },
        { key: "dueDate", label: "Due Date" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const SalaryAdvancesTab = () => {
  const { list, loading } = usePayrollEntity("salaryAdvances");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name"]}
      searchPlaceholder="Search salary advances..."
      onAdd={{ label: "New Advance" }}
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "amount", label: "Amount", align: "right", render: (r) => fmtRs(r.amount) },
        { key: "requestDate", label: "Request Date" },
        { key: "recoveryMonth", label: "Recovery Month" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const LoansAdvances = () => {
  const tabs = [
    { key: "loans", label: "Loan Management", icon: <RequestQuoteIcon />, content: <LoanManagementTab /> },
    { key: "installments", label: "Loan Installments", icon: <PaymentsIcon />, content: <LoanInstallmentsTab /> },
    { key: "advances", label: "Salary Advances", icon: <SavingsIcon />, content: <SalaryAdvancesTab /> },
  ];

  return (
    <TabbedPage
      icon={<RequestQuoteIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Loans & Advances"
      subtitle="Manage staff loans, installment schedules and salary advances."
      tabs={tabs}
    />
  );
};

export default LoansAdvances;
