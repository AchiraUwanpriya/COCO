import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
  Grid,
  Avatar,
  Chip,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const PRIMARY = "#1B5C20";

const Field = ({ label, value }) => (
  <Grid item xs={12} sm={6}>
    <Typography variant="caption" color="#8A8A8A" sx={{ textTransform: "uppercase", letterSpacing: 0.4 }}>
      {label}
    </Typography>
    <Typography variant="body2" fontWeight={600} sx={{ mt: 0.2, wordBreak: "break-word" }}>
      {value && String(value).trim() !== "" ? value : "-"}
    </Typography>
  </Grid>
);

const SectionTitle = ({ children }) => (
  <Typography
    variant="subtitle2"
    fontWeight={700}
    color={PRIMARY}
    sx={{ mt: 2, mb: 1, textTransform: "uppercase", fontSize: 12, letterSpacing: 0.6 }}
  >
    {children}
  </Typography>
);

// const ADDRESS_TYPE_LABELS = {
//   P: "Address (Permanent)",
//   C: "Address (Current)",
// };

/**
 * Read-only full profile view for an employee, showing every field
 * captured in the employee master (HR / Bank / Employment details).
 */
const EmployeeProfileDialog = ({ open, onClose, employee }) => {
  if (!employee) return null;

  // const addressLabel = ADDRESS_TYPE_LABELS[employee.addressType] || "Address";

  const hasAddress = (address) => {
    if (!address) return false;

    const parts = String(address)
      .split(",")
      .map((part) => part.trim());

    return parts.some((part) => part !== "" && part !== "-");
  };

  const hasPermanentAddress = hasAddress(employee.permanentAddress);
  const hasCurrentAddress = hasAddress(employee.currentAddress);
  const hasBankAccount = employee.accountNumber && String(employee.accountNumber).trim() !== "-" && String(employee.accountNumber).trim() !== "";

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #EFEFEF",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar sx={{ width: 42, height: 42, bgcolor: PRIMARY }}>
            {employee.name?.split(" ").pop()?.charAt(0) || "?"}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" fontWeight={700}>
              {employee.name}
            </Typography>
            <Typography variant="caption" color="#8A8A8A">
              {employee.empNo} &middot; {employee.designation}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            size="small"
            label={employee.status}
            sx={{ backgroundColor: "#E6F4E6", color: PRIMARY, fontWeight: 600 }}
          />
          <IconButton onClick={onClose} size="small">
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <SectionTitle>Personal Details</SectionTitle>
        <Grid container spacing={2}>
          <Field label="Gender" value={employee.gender} />
          <Field label="Date of Birth" value={employee.dob} />
          <Field label="Age" value={employee.age} />
          <Field label="Marital Status" value={employee.maritalStatus} />
          <Field label="Religion" value={employee.religion} />
          {/* <Field label="Nationality" value={employee.nationality} /> */}
          {/* <Field label="Blood Group" value={employee.bloodGroup} /> */}
          <Field label="Mobile Number" value={employee.mobile} />
          {/* <Field label="Personal Email" value={employee.personalEmail} /> */}
          <Field label="Company Email" value={employee.companyEmail} />
          <Field label="NIC Number" value={employee.nic} />
          {/* <Field label="Address" value={employee.address} /> */}

          <Field label="Permanent Address" value={hasPermanentAddress ? employee.permanentAddress : "-"} />
          <Field label="Current Address" value={hasCurrentAddress ? employee.currentAddress : "-"} />
        </Grid>

        <Divider sx={{ my: 1.5 }} />
        <SectionTitle>Emergency Contact</SectionTitle>
        <Grid container spacing={2}>
          <Field label="Contact Name" value={employee.contactName} />
          <Field label="Relationship" value={employee.contactRelationship} />
          <Field label="Contact Number" value={employee.contactNumber} />
        </Grid>

        <Divider sx={{ my: 1.5 }} />
        <SectionTitle>Employment Details</SectionTitle>
        <Grid container spacing={2}>
          <Field label="Designation" value={employee.designation} />
          {/* <Field label="Department" value={employee.department} /> */}
          <Field label="Location" value={employee.location} />
          <Field label="Grade" value={employee.grade} />
          <Field label="Employment Category" value={employee.employmentCategory} />
          <Field label="Shift" value={employee.shift} />
          <Field label="Cost Center" value={employee.costCenter} />
          <Field label="Group" value={employee.group} />
          <Field label="Date of Joining" value={employee.joinDate} />
          <Field label="Years of Service" value={employee.yearsOfService} />

          {/* For now, this will be the same as years of service */}
          {/* <Field label="Total Experience" value={employee.totalExperience} /> */}
          <Field label="Total Experience" value={employee.yearsOfService} />

          <Field label="Notice Period" value={employee.noticePeriod} />
          <Field label="Direct Reporting Staff Id" value={employee.reportingStaffNo} />
          <Field label="Direct Reporting To" value={`${employee.reportingTo || "-"}`} />
          {/* <Field label="Group" value={employee.group} /> */}
        </Grid>

        <Divider sx={{ my: 1.5 }} />
        <SectionTitle>Qualification</SectionTitle>
        <Grid container spacing={2}>
          <Field label="Non-Technical" value={employee.nonTechnicalQualificationName} />
          <Field label="Professional" value={employee.professionalQualificationName} />
          <Field label="Technical" value={employee.technicalQualificationName} />
        </Grid>

        <Divider sx={{ my: 1.5 }} />
        <SectionTitle>Bank &amp; EPF Details</SectionTitle>
        <Grid container spacing={2}>
          <Field label="EPF Number" value={employee.epfNo} />
          <Field label="Bank Name" value={hasBankAccount ? employee.bankName : "-"} />
          <Field label="Account Number" value={employee.accountNumber} />
          <Field label="Branch - Code" value={hasBankAccount ? `${employee.branch} (${employee.branchCode})` : "-"} />
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

export default EmployeeProfileDialog;
