import { Box, Paper, Typography } from "@mui/material";

/**
 * Small KPI / stat card.
 * icon: MUI icon element
 * label: caption text
 * value: main stat value
 * color: accent color for the icon chip (defaults to brand green)
 */
const StatCard = ({ icon, label, value, color = "#1B5C20" }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 3,
        border: "1px solid #EAEAEA",
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        height: "100%",
      }}
    >
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 2,
          backgroundColor: `${color}1A`,
          color: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box sx={{ overflow: "hidden" }}>
        <Typography variant="h6" fontWeight={700} noWrap>
          {value}
        </Typography>
        <Typography variant="caption" color="#646464" noWrap>
          {label}
        </Typography>
      </Box>
    </Paper>
  );
};

export default StatCard;
