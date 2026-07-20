import { Button, Stack } from "@mui/material";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import HistoryIcon from "@mui/icons-material/History";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import { toast } from "react-toastify";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const PendingApprovalTab = () => {
  const { list, loading, save } = usePayrollEntity("pendingPayroll");

  const act = (row, status) => {
    save({ id: row.id, status }, true).then(() =>
      toast.success(`${row.batch} ${status.toLowerCase()}.`, { autoClose: 2000 })
    );
  };

  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["batch", "submittedBy"]}
      searchPlaceholder="Search pending payroll batches..."
      columns={[
        { key: "batch", label: "Batch" },
        { key: "employeeCount", label: "Employees", align: "right" },
        { key: "netAmount", label: "Net Amount", align: "right", render: (r) => fmtRs(r.netAmount) },
        { key: "submittedBy", label: "Submitted By" },
        { key: "submittedOn", label: "Submitted On" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
        {
          key: "actions",
          label: "Actions",
          align: "center",
          render: (r) => (
            <Stack direction="row" spacing={1} justifyContent="center">
              <Button size="small" startIcon={<CheckCircleOutlineIcon />} onClick={() => act(r, "Approved")} sx={{ textTransform: "none", color: PRIMARY }}>
                Approve
              </Button>
              <Button size="small" startIcon={<CancelOutlinedIcon />} onClick={() => act(r, "Rejected")} sx={{ textTransform: "none", color: "#C0392B" }}>
                Reject
              </Button>
            </Stack>
          ),
        },
      ]}
    />
  );
};

const ApprovalHistoryTab = () => {
  const { list, loading } = usePayrollEntity("approvalHistory");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["batch", "approvedBy"]}
      searchPlaceholder="Search approval history..."
      columns={[
        { key: "batch", label: "Batch" },
        { key: "action", label: "Action", render: (r) => <StatusChip status={r.action} /> },
        { key: "approvedBy", label: "By" },
        { key: "date", label: "Date" },
      ]}
    />
  );
};

const PayrollApproval = () => {
  const tabs = [
    { key: "pending", label: "Pending Payroll", icon: <PendingActionsIcon />, content: <PendingApprovalTab /> },
    { key: "history", label: "Approval History", icon: <HistoryIcon />, content: <ApprovalHistoryTab /> },
  ];

  return (
    <TabbedPage
      icon={<FactCheckIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Payroll Approval"
      subtitle="Review, approve or reject payroll batches before payments are released."
      tabs={tabs}
    />
  );
};

export default PayrollApproval;
