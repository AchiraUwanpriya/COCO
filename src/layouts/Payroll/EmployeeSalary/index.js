import BadgeIcon from "@mui/icons-material/Badge";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PriceChangeIcon from "@mui/icons-material/PriceChange";
import HistoryIcon from "@mui/icons-material/History";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const EmployeeSalaryTab = () => {
  const { list, loading } = usePayrollEntity("employeeSalary");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name", "department"]}
      searchPlaceholder="Search by employee name or number..."
      onAdd={{ label: "Assign Salary" }}
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "designation", label: "Designation" },
        { key: "grade", label: "Grade" },
        { key: "basic", label: "Basic Salary", align: "right", render: (r) => fmtRs(r.basic) },
        { key: "allowances", label: "Allowances", align: "right", render: (r) => fmtRs(r.allowances) },
        { key: "effectiveDate", label: "Effective Date" },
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
        { key: "type", label: "Type" },
        { key: "payType", label: "Pay Type" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const SalaryRevisionTab = () => {
  const { list, loading } = usePayrollEntity("salaryRevision");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name"]}
      searchPlaceholder="Search salary revisions..."
      onAdd={{ label: "New Revision" }}
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "oldBasic", label: "Old Basic", align: "right", render: (r) => fmtRs(r.oldBasic) },
        { key: "newBasic", label: "New Basic", align: "right", render: (r) => fmtRs(r.newBasic) },
        { key: "increasePct", label: "Increase" },
        { key: "effectiveDate", label: "Effective Date" },
        { key: "reason", label: "Reason" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const IncrementHistoryTab = () => {
  const { list, loading } = usePayrollEntity("incrementHistory");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name", "cycle"]}
      searchPlaceholder="Search increment history..."
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "cycle", label: "Review Cycle" },
        { key: "oldBasic", label: "Previous Basic", align: "right", render: (r) => fmtRs(r.oldBasic) },
        { key: "newBasic", label: "New Basic", align: "right", render: (r) => fmtRs(r.newBasic) },
        { key: "increasePct", label: "Increase" },
        { key: "effectiveDate", label: "Effective Date" },
      ]}
    />
  );
};

const PayrollEmployeeSalary = () => {
  const tabs = [
    { key: "salary", label: "Employee Salary", icon: <BadgeIcon />, content: <EmployeeSalaryTab /> },
    { key: "components", label: "Salary Components", icon: <ListAltIcon />, content: <SalaryComponentsTab /> },
    { key: "revision", label: "Salary Revision", icon: <PriceChangeIcon />, content: <SalaryRevisionTab /> },
    { key: "history", label: "Increment History", icon: <HistoryIcon />, content: <IncrementHistoryTab /> },
  ];

  return (
    <TabbedPage
      icon={<BadgeIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Employee Salary"
      subtitle="Assign, revise and track individual employee salary records."
      tabs={tabs}
    />
  );
};

export default PayrollEmployeeSalary;
