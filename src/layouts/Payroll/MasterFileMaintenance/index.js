import { Box, Chip, Switch, FormControlLabel } from "@mui/material";
import FolderCopyIcon from "@mui/icons-material/FolderCopy";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ViewListIcon from "@mui/icons-material/ViewList";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import ListAltIcon from "@mui/icons-material/ListAlt";
import TuneIcon from "@mui/icons-material/Tune";
import ExtensionIcon from "@mui/icons-material/Extension";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SavingsIcon from "@mui/icons-material/Savings";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const TypeChip = ({ type }) => (
  <Chip
    size="small"
    label={type}
    sx={{
      backgroundColor: type === "Earning" ? "#E6F4E6" : "#FDECEA",
      color: type === "Earning" ? PRIMARY : "#C0392B",
      fontWeight: 600,
    }}
  />
);

const BoolCell = ({ value }) => (
  <span style={{ color: value ? PRIMARY : "#B0B0B0", fontWeight: 600 }}>
    {value ? "Yes" : "No"}
  </span>
);

const PeriodsTab = () => {
  const { list, loading } = usePayrollEntity("payrollPeriods");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["code", "name"]}
      searchPlaceholder="Search periods..."
      onAdd={{ label: "New Period" }}
      columns={[
        { key: "code", label: "Period Code" },
        { key: "name", label: "Period Name" },
        { key: "startDate", label: "Start Date" },
        { key: "endDate", label: "End Date" },
        { key: "payDate", label: "Pay Date" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const ComponentsTab = () => {
  const { list, loading } = usePayrollEntity("payrollComponents");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["code", "name"]}
      searchPlaceholder="Search components..."
      onAdd={{ label: "New Component" }}
      columns={[
        { key: "code", label: "Code" },
        { key: "name", label: "Component Name" },
        { key: "type", label: "Type", render: (r) => <TypeChip type={r.type} /> },
        { key: "payType", label: "Pay Type" },
        { key: "calcMethod", label: "Calculation Method" },
        { key: "taxable", label: "Taxable", render: (r) => <BoolCell value={r.taxable} /> },
        { key: "epf", label: "EPF", render: (r) => <BoolCell value={r.epf} /> },
        { key: "etf", label: "ETF", render: (r) => <BoolCell value={r.etf} /> },
        { key: "otPayable", label: "OT Payable", render: (r) => <BoolCell value={r.otPayable} /> },
        { key: "sortOrder", label: "Sort Order", align: "right" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const SalaryStructuresTab = () => {
  const { list, loading } = usePayrollEntity("salaryStructures");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["code", "name", "grade"]}
      searchPlaceholder="Search salary structures..."
      onAdd={{ label: "New Structure" }}
      columns={[
        { key: "code", label: "Code" },
        { key: "name", label: "Structure Name" },
        { key: "grade", label: "Applicable Grade" },
        { key: "components", label: "Components" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const SalaryComponentsTab = () => {
  const { list, loading } = usePayrollEntity("salaryComponents");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["code", "name"]}
      searchPlaceholder="Search salary components..."
      columns={[
        { key: "code", label: "Code" },
        { key: "name", label: "Component Name" },
        { key: "type", label: "Type", render: (r) => <TypeChip type={r.type} /> },
        { key: "payType", label: "Pay Type" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const ConfigurationTab = () => (
  <Box
    sx={{
      p: 3,
      backgroundColor: "#fff",
      borderRadius: 3,
      border: "1px solid #EAEAEA",
      display: "flex",
      flexDirection: "column",
      gap: 1.5,
    }}
  >
    <FormControlLabel
      control={<Switch defaultChecked sx={{ "& .Mui-checked": { color: PRIMARY } }} />}
      label="Auto-calculate EPF / ETF on payroll generation"
    />
    <FormControlLabel
      control={<Switch defaultChecked sx={{ "& .Mui-checked": { color: PRIMARY } }} />}
      label="Auto-calculate PAYE using the active tax table"
    />
    <FormControlLabel
      control={<Switch sx={{ "& .Mui-checked": { color: PRIMARY } }} />}
      label="Round net pay to the nearest whole rupee"
    />
    <FormControlLabel
      control={<Switch defaultChecked sx={{ "& .Mui-checked": { color: PRIMARY } }} />}
      label="Require approval before releasing payslips"
    />
    <FormControlLabel
      control={<Switch sx={{ "& .Mui-checked": { color: PRIMARY } }} />}
      label="Allow negative net pay (advance recovery overrides)"
    />
  </Box>
);

const GLMappingTab = () => {
  const { list, loading } = usePayrollEntity("glMapping");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["componentCode", "componentName"]}
      searchPlaceholder="Search GL mappings..."
      onAdd={{ label: "New Mapping" }}
      columns={[
        { key: "componentCode", label: "Component" },
        { key: "componentName", label: "Component Name" },
        { key: "debitAccount", label: "Debit Account" },
        { key: "creditAccount", label: "Credit Account" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const TaxConfigurationTab = () => {
  const { list, loading } = usePayrollEntity("taxConfiguration");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["bracket"]}
      searchPlaceholder="Search tax brackets..."
      onAdd={{ label: "New Bracket" }}
      columns={[
        { key: "bracket", label: "Bracket" },
        { key: "fromAmount", label: "From (Rs.)", align: "right", render: (r) => fmtRs(r.fromAmount) },
        {
          key: "toAmount",
          label: "To (Rs.)",
          align: "right",
          render: (r) => (r.toAmount == null ? "and above" : fmtRs(r.toAmount)),
        },
        { key: "rate", label: "Rate" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const EpfEtfTab = () => {
  const { list, loading } = usePayrollEntity("epfEtfConfiguration");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["type", "contributor"]}
      searchPlaceholder="Search EPF/ETF configuration..."
      onAdd={{ label: "New Rule" }}
      columns={[
        { key: "type", label: "Fund" },
        { key: "contributor", label: "Contributor" },
        { key: "rate", label: "Rate" },
        { key: "basedOn", label: "Based On" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const BankConfigurationTab = () => {
  const { list, loading } = usePayrollEntity("bankConfiguration");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["bank", "branchCode"]}
      searchPlaceholder="Search bank configuration..."
      onAdd={{ label: "New Bank" }}
      columns={[
        { key: "bank", label: "Bank" },
        { key: "branchCode", label: "Branch Code" },
        { key: "swiftCode", label: "Swift Code" },
        { key: "fileFormat", label: "File Format" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const PayrollMasterFileMaintenance = () => {
  const tabs = [
    { key: "periods", label: "Payroll Periods", icon: <EventNoteIcon />, content: <PeriodsTab /> },
    { key: "components", label: "Payroll Components", icon: <ViewListIcon />, content: <ComponentsTab /> },
    { key: "structures", label: "Salary Structures", icon: <AccountTreeIcon />, content: <SalaryStructuresTab /> },
    { key: "salaryComponents", label: "Salary Components", icon: <ListAltIcon />, content: <SalaryComponentsTab /> },
    { key: "config", label: "Payroll Configuration", icon: <TuneIcon />, content: <ConfigurationTab /> },
    { key: "gl", label: "GL Mapping", icon: <ExtensionIcon />, content: <GLMappingTab /> },
    { key: "tax", label: "Tax Configuration (PAYE)", icon: <ReceiptLongIcon />, content: <TaxConfigurationTab /> },
    { key: "epfEtf", label: "EPF/ETF Configuration", icon: <SavingsIcon />, content: <EpfEtfTab /> },
    { key: "bank", label: "Bank Configuration", icon: <AccountBalanceIcon />, content: <BankConfigurationTab /> },
  ];

  return (
    <TabbedPage
      icon={<FolderCopyIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Payroll - Master File Maintenance"
      subtitle="Maintain all payroll master data such as components, periods, salary structures, configuration and other payroll setup."
      tabs={tabs}
    />
  );
};

export default PayrollMasterFileMaintenance;
