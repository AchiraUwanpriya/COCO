import { Checkbox } from "@mui/material";
import LayersIcon from "@mui/icons-material/Layers";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";

const PRIMARY = "#1B5C20";

const BatchManagementTab = () => {
  const { list, loading } = usePayrollEntity("batchManagement");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["name", "period", "type"]}
      searchPlaceholder="Search batches..."
      onAdd={{ label: "New Batch" }}
      columns={[
        { key: "name", label: "Batch Name" },
        { key: "period", label: "Period" },
        { key: "type", label: "Type" },
        { key: "employeeCount", label: "Employees", align: "right" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const BatchEmployeeSelectionTab = () => {
  const { list, loading } = usePayrollEntity("batchEmployeeSelection");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name", "department"]}
      searchPlaceholder="Search employees..."
      columns={[
        { key: "included", label: "Include", render: (r) => <Checkbox checked={!!r.included} sx={{ color: PRIMARY, "&.Mui-checked": { color: PRIMARY } }} /> },
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "department", label: "Department" },
        { key: "batch", label: "Batch" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const BatchApprovalTab = () => {
  const { list, loading } = usePayrollEntity("batchApproval");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["name", "submittedBy"]}
      searchPlaceholder="Search pending batch approvals..."
      columns={[
        { key: "name", label: "Batch Name" },
        { key: "period", label: "Period" },
        { key: "submittedBy", label: "Submitted By" },
        { key: "submittedOn", label: "Submitted On" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const PayrollBatches = () => {
  const tabs = [
    { key: "management", label: "Batch Management", icon: <LayersIcon />, content: <BatchManagementTab /> },
    { key: "selection", label: "Batch Employee Selection", icon: <PeopleAltIcon />, content: <BatchEmployeeSelectionTab /> },
    { key: "approval", label: "Batch Approval", icon: <FactCheckIcon />, content: <BatchApprovalTab /> },
  ];

  return (
    <TabbedPage
      icon={<LayersIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Payroll Batches"
      subtitle="Group employees into payroll batches and route them for approval."
      tabs={tabs}
    />
  );
};

export default PayrollBatches;
