import { Button } from "@mui/material";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import ExtensionIcon from "@mui/icons-material/Extension";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PostAddIcon from "@mui/icons-material/PostAdd";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { toast } from "react-toastify";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const GLMappingTab = () => {
  const { list, loading } = usePayrollEntity("glMapping");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["componentCode", "componentName"]}
      searchPlaceholder="Search GL mappings..."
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

const PayrollJournalTab = () => {
  const { list, loading } = usePayrollEntity("payrollJournal");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["account"]}
      searchPlaceholder="Search journal accounts..."
      columns={[
        { key: "account", label: "Account" },
        { key: "period", label: "Period" },
        { key: "debit", label: "Debit", align: "right", render: (r) => (r.debit ? fmtRs(r.debit) : "-") },
        { key: "credit", label: "Credit", align: "right", render: (r) => (r.credit ? fmtRs(r.credit) : "-") },
      ]}
    />
  );
};

const JournalPostingTab = () => {
  const { list, loading, save } = usePayrollEntity("journalPosting");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["batch", "postedBy"]}
      searchPlaceholder="Search journal postings..."
      onAdd={{
        label: "Post New Journal",
        onClick: () =>
          save(
            { batch: "July 2026 Monthly Batch", postedOn: "2026-08-01", postedBy: "Finance Officer", status: "Posted" },
            false
          ).then(() => toast.success("Payroll journal posted to Finance.", { autoClose: 2000 })),
      }}
      columns={[
        { key: "batch", label: "Batch" },
        { key: "postedOn", label: "Posted On" },
        { key: "postedBy", label: "Posted By" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const ExportToFinanceTab = () => {
  const { list, loading } = usePayrollEntity("exportToFinance");
  const notify = (r) => toast.info(`Downloading export for ${r.batch} (demo).`, { autoClose: 2000 });
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["batch", "format"]}
      searchPlaceholder="Search finance exports..."
      columns={[
        { key: "batch", label: "Batch" },
        { key: "format", label: "Format" },
        { key: "exportedOn", label: "Exported On" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
        {
          key: "actions",
          label: "Actions",
          align: "center",
          render: (r) => (
            <Button size="small" startIcon={<UploadFileIcon />} onClick={() => notify(r)} sx={{ textTransform: "none", color: PRIMARY }}>
              Download
            </Button>
          ),
        },
      ]}
    />
  );
};

const FinanceIntegration = () => {
  const tabs = [
    { key: "gl", label: "GL Mapping", icon: <ExtensionIcon />, content: <GLMappingTab /> },
    { key: "journal", label: "Payroll Journal", icon: <MenuBookIcon />, content: <PayrollJournalTab /> },
    { key: "posting", label: "Journal Posting", icon: <PostAddIcon />, content: <JournalPostingTab /> },
    { key: "export", label: "Export to Finance", icon: <AccountTreeIcon />, content: <ExportToFinanceTab /> },
  ];

  return (
    <TabbedPage
      icon={<AccountTreeIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Finance Integration"
      subtitle="Map payroll components to the general ledger and post payroll journals to eFinancials."
      tabs={tabs}
    />
  );
};

export default FinanceIntegration;
