import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  IconButton,
  Box,
  Typography,
  Grid,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const PRIMARY = "#1B5C20";

/**
 * Reusable Add/Edit form dialog used across HR pages.
 *
 * fields: [{ name, label, type: 'text'|'select'|'date'|'number', options?, required?, half? }]
 * values: current form values keyed by field name
 * errors: validation errors keyed by field name
 * onChange(name, value): called when a field changes
 * onSubmit(): called when the Save button is pressed
 */
const FormModal = ({
  open,
  onClose,
  title,
  subtitle,
  fields,
  values,
  errors = {},
  onChange,
  onSubmit,
  submitLabel = "Save",
  maxWidth = "sm",
  saving = false,
  readOnly =  false,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth={maxWidth}
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          pb: 1,
        }}
      >
        <Box>
          <Typography variant="h6" fontWeight={700} color={PRIMARY}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="#8A8A8A">
              {subtitle}
            </Typography>
          )}
        </Box>
        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2} sx={{ pt: 1 }}>
          {fields.map((f) => (
            <Grid item xs={12} sm={f.half ? 6 : 12} key={f.name || f.label}>
              {f.type === "section" ? (
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  color={PRIMARY}
                  sx={{ mt: 1, borderBottom: "1px solid #EAEAEA", pb: 0.5 }}
                >
                  {f.label}
                </Typography>
              ) : f.type === "checkbox" ? (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={Boolean(values[f.name])}
                      onChange={(e) => onChange(f.name, e.target.checked)}
                      disabled={readOnly || f.disabled}
                      sx={{
                        color: PRIMARY,
                        "&.Mui-checked": {
                          color: PRIMARY,
                        },
                        "&.Mui-disabled": {
                          color: PRIMARY,
                          opacity: 0.8,
                        },
                      }}
                    />
                  }
                  label={f.label}
                />
              ) : f.type === "select" ? (
                  readOnly ? (
                    <TextField
                      label={f.label}
                      value={
                        f.options.find((o) => {
                          const opt = typeof o === "object" ? 0 : { value: o, label: o };
                          return opt.value === values[f.name];
                        })?.label || "-"
                      }
                      fullWidth
                      size="small"
                      InputProps={{
                        readOnly: true,
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,

                          "&.Mui-disabled": {
                            backgroundColor: "#FAFAFA",
                          },

                          "&.Mui-disabled .MuiOutlinedInput-input": {
                            WebkitTextFillColor: "#333",
                            color: "#333",
                          },
                        },

                        "& .MuiInputLabel-root.Mui-disabled": {
                          color: "#666",
                        },
                      }}
                    />
                  ) : (
                    <TextField
                        select
                        label={f.label}
                        value={
                          readOnly ? values[f.name] || "-" : values[f.name] ?? ""
                        }
                        onChange={(e) => onChange(f.name, e.target.value)}
                        error={!!errors[f.name]}
                        helperText={errors[f.name] || " "}
                        fullWidth
                        size="small"
                        required={f.required}
                        disabled={readOnly || f.disabled}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,

                            "&.Mui-disabled": {
                              backgroundColor: "#FAFAFA",
                            },

                            "&.Mui-disabled .MuiOutlinedInput-input": {
                              WebkitTextFillColor: "#333",
                              color: "#333",
                            },
                          },

                          "& .MuiInputLabel-root.Mui-disabled": {
                            color: "#666",
                          },
                        }}
                    >
                      {f.options.map((o) => {
                          const opt = typeof o === "object" ? o : { value: o, label: o };
                          return (
                            <MenuItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </MenuItem>
                          );
                        })}
                      </TextField>
                  )
              ) : (
                <TextField
                  type={f.type === "multiline" ? "text" : f.type || "text"}
                  label={f.label}
                  value={values[f.name] ?? ""}
                  onChange={(e) => onChange(f.name, e.target.value)}
                  error={!!errors[f.name]}
                  helperText={errors[f.name] || " "}
                  fullWidth
                  size="small"
                  required={f.required}
                  disabled={readOnly || f.disabled}
                  multiline={f.type === "multiline"}
                  minRows={f.type === "multiline" ? 2 : undefined}
                  InputLabelProps={
                    f.type === "date" ? { shrink: true } : undefined
                  }
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,

                      "&.Mui-disabled": {
                        backgroundColor: "#FAFAFA",
                      },

                      "&.Mui-disabled .MuiOutlinedInput-input": {
                        WebkitTextFillColor: "#333",
                        color: "#333",
                      },
                    },

                    "& .MuiInputLabel-root.Mui-disabled": {
                      color: "#666",
                    },
                  }}
                />
              )}
            </Grid>
          ))}
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={onClose}
          sx={{ textTransform: "none", color: "#646464" }}
        >
          {readOnly ? "Close" : "Cancel"}
        </Button>
        
        {!readOnly && (
          <Button
            onClick={onSubmit}
            variant="contained"
            disabled={saving}
            sx={{
              backgroundColor: PRIMARY,
              textTransform: "none",
              borderRadius: 2,
              px: 3,
              "&:hover": { backgroundColor: "#145016" },
            }}
          >
            {saving ? "Saving..." : submitLabel}
          </Button>
        )}

      </DialogActions>
    </Dialog>
  );
};

export default FormModal;
