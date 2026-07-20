import { Button } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RuleIcon from "@mui/icons-material/Rule";
import SummarizeIcon from "@mui/icons-material/Summarize";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { toast } from "react-toastify";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const OvertimeEntryTab = () => {
  const { list, loading } = usePayrollEntity("overtimeEntry");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name"]}
      searchPlaceholder="Search overtime entries..."
      onAdd={{ label: "New Entry" }}
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "date", label: "Date" },
        { key: "hours", label: "Hours", align: "right" },
        { key: "rate", label: "Rate" },
        { key: "amount", label: "Amount", align: "right", render: (r) => fmtRs(r.amount) },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const OvertimeApprovalTab = () => {
  const { list, loading, save } = usePayrollEntity("overtimeApproval");

  const approve = (row) => {
    save({ id: row.id, status: "Approved" }, true).then(() =>
      toast.success(`Overtime for ${row.name} approved.`, { autoClose: 2000 })
    );
  };

  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name"]}
      searchPlaceholder="Search pending overtime..."
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "date", label: "Date" },
        { key: "hours", label: "Hours", align: "right" },
        { key: "amount", label: "Amount", align: "right", render: (r) => fmtRs(r.amount) },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
        {
          key: "actions",
          label: "Actions",
          align: "center",
          render: (r) => (
            <Button
              size="small"
              startIcon={<CheckCircleOutlineIcon />}
              onClick={() => approve(r)}
              sx={{ textTransform: "none", color: PRIMARY }}
            >
              Approve
            </Button>
          ),
        },
      ]}
    />
  );
};

const OvertimeSummaryTab = () => {
  const { list, loading } = usePayrollEntity("overtimeSummary");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["department"]}
      searchPlaceholder="Search departments..."
      columns={[
        { key: "department", label: "Department" },
        { key: "month", label: "Period" },
        { key: "totalHours", label: "Total Hours", align: "right" },
        { key: "totalAmount", label: "Total Amount", align: "right", render: (r) => fmtRs(r.totalAmount) },
      ]}
    />
  );
};

const Overtime = () => {
  const tabs = [
    { key: "entry", label: "Overtime Entry", icon: <AccessTimeIcon />, content: <OvertimeEntryTab /> },
    { key: "approval", label: "Overtime Approval", icon: <RuleIcon />, content: <OvertimeApprovalTab /> },
    { key: "summary", label: "Overtime Summary", icon: <SummarizeIcon />, content: <OvertimeSummaryTab /> },
  ];

  return (
    <TabbedPage
      icon={<AccessTimeIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Overtime"
      subtitle="Record, approve and summarize overtime hours before payroll processing."
      tabs={tabs}
    />
  );
};

export default Overtime;
