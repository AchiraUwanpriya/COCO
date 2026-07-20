import { Box, Typography } from "@mui/material";

const PRIMARY = "#1B5C20";

/**
 * Consistent page header used across interface pages.
 * icon: MUI icon element
 * title: page title
 * subtitle: short description shown under the title
 * action: optional element (e.g. a button) rendered on the right
 */
const PageHeader = ({ icon, title, subtitle, action }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "center" },
        flexDirection: { xs: "column", sm: "row" },
        justifyContent: "space-between",
        gap: 2,
        mb: 3,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {icon}
        <Box>
          <Typography variant="h5" fontWeight={600} color={PRIMARY}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="#646464">
              {subtitle}
            </Typography>
          )}
        </Box>
      </Box>
      {action && <Box>{action}</Box>}
    </Box>
  );
};

export default PageHeader;
