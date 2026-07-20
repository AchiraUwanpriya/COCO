import { Button, Stack } from "@mui/material";
import ReceiptIcon from "@mui/icons-material/Receipt";
import EmailIcon from "@mui/icons-material/EmailOutlined";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import HistoryIcon from "@mui/icons-material/History";
import { toast } from "react-toastify";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const GeneratePayslipsTab = () => {
  const { list, loading, save } = usePayrollEntity("payslips");
  const notify = (r) => toast.info(`Previewing payslip for ${r.name} (demo).`, { autoClose: 2000 });
  const sendEmail = (r) =>
    save({ id: r.id, emailStatus: "Sent" }, true).then(() =>
      toast.success(`Payslip emailed to ${r.name}.`, { autoClose: 2000 })
    );

  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name"]}
      searchPlaceholder="Search payslips..."
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "period", label: "Period" },
        { key: "net", label: "Net Pay", align: "right", render: (r) => fmtRs(r.net) },
        { key: "emailStatus", label: "Email Status", render: (r) => <StatusChip status={r.emailStatus} /> },
        {
          key: "actions",
          label: "Actions",
          align: "center",
          render: (r) => (
            <Stack direction="row" spacing={1} justifyContent="center">
              <Button size="small" startIcon={<VisibilityIcon />} onClick={() => notify(r)} sx={{ textTransform: "none", color: "#646464" }}>
                View
              </Button>
              <Button size="small" startIcon={<EmailIcon />} onClick={() => sendEmail(r)} sx={{ textTransform: "none", color: PRIMARY }}>
                Email
              </Button>
            </Stack>
          ),
        },
      ]}
    />
  );
};

const PayslipHistoryTab = () => {
  const { list, loading } = usePayrollEntity("payslipHistory");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["empNo", "name", "period"]}
      searchPlaceholder="Search payslip history..."
      columns={[
        { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
        { key: "period", label: "Period" },
        { key: "net", label: "Net Pay", align: "right", render: (r) => fmtRs(r.net) },
        { key: "downloadedOn", label: "Last Downloaded" },
      ]}
    />
  );
};

const Payslips = () => {
  const tabs = [
    { key: "generate", label: "Generate & Email Payslips", icon: <ReceiptIcon />, content: <GeneratePayslipsTab /> },
    { key: "history", label: "Employee Payslip History", icon: <HistoryIcon />, content: <PayslipHistoryTab /> },
  ];

  return (
    <TabbedPage
      icon={<ReceiptIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Payslips"
      subtitle="Generate, preview, email and review the history of employee payslips."
      tabs={tabs}
    />
  );
};

export default Payslips;
