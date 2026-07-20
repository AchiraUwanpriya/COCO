import { useState } from "react";
import { Box, Paper, Tabs, Tab } from "@mui/material";
import PageHeader from "../PageHeader/PageHeader";

const PRIMARY = "#1B5C20";

/**
 * tabs: [{ key, label, icon, content }]
 */
const TabbedPage = ({ icon, title, subtitle, action, tabs, defaultTab }) => {
  const [active, setActive] = useState(defaultTab || (tabs[0] && tabs[0].key));
  const activeTab = tabs.find((t) => t.key === active) || tabs[0];

  return (
    <Box>
      <PageHeader icon={icon} title={title} subtitle={subtitle} action={action} />

      <Paper
        elevation={0}
        sx={{ borderRadius: 3, border: "1px solid #EAEAEA", mb: 3, overflow: "hidden" }}
      >
        <Tabs
          value={activeTab ? activeTab.key : false}
          onChange={(_, value) => setActive(value)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: "1px solid #EAEAEA",
            px: 1,
            "& .MuiTab-root": {
              textTransform: "none",
              minHeight: 64,
              color: "#646464",
              fontWeight: 500,
            },
            "& .Mui-selected": { color: `${PRIMARY} !important`, fontWeight: 700 },
            "& .MuiTabs-indicator": { backgroundColor: PRIMARY, height: 3 },
          }}
        >
          {tabs.map((t) => (
            <Tab key={t.key} value={t.key} icon={t.icon} iconPosition="top" label={t.label} />
          ))}
        </Tabs>
      </Paper>

      {activeTab && <Box>{activeTab.content}</Box>}
    </Box>
  );
};

export default TabbedPage;
