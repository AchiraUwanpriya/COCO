import { Chip } from "@mui/material";

const PRIMARY = "#1B5C20";

// label -> { bg, text } color map. Falls back to a neutral grey chip for
// any status not listed here so new statuses never look broken.
const DEFAULT_COLORS = {
  Active: { bg: "#E6F4E6", text: PRIMARY },
  Approved: { bg: "#E6F4E6", text: PRIMARY },
  Completed: { bg: "#E6F4E6", text: PRIMARY },
  Confirmed: { bg: "#E6F4E6", text: PRIMARY },
  Posted: { bg: "#E6F4E6", text: PRIMARY },
  Paid: { bg: "#E6F4E6", text: PRIMARY },
  Generated: { bg: "#E6F4E6", text: PRIMARY },
  Selected: { bg: "#E6F4E6", text: PRIMARY },
  Open: { bg: "#E3F2FD", text: "#1565C0" },
  "In Progress": { bg: "#E3F2FD", text: "#1565C0" },
  Scheduled: { bg: "#E3F2FD", text: "#1565C0" },
  "Not Sent": { bg: "#F2F2F2", text: "#646464" },
  Pending: { bg: "#FFF4E0", text: "#B26A00" },
  Overdue: { bg: "#FDECEA", text: "#C0392B" },
  Rejected: { bg: "#FDECEA", text: "#C0392B" },
  Closed: { bg: "#F2F2F2", text: "#646464" },
  Inactive: { bg: "#F2F2F2", text: "#646464" },
};

const StatusChip = ({ status }) => {
  const colors = DEFAULT_COLORS[status] || { bg: "#F2F2F2", text: "#646464" };
  return (
    <Chip
      size="small"
      label={status}
      sx={{ backgroundColor: colors.bg, color: colors.text, fontWeight: 600 }}
    />
  );
};

export default StatusChip;
