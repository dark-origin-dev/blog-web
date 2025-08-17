import React from 'react';
import { useColorScheme } from '@mui/material/styles';
import { ToggleButtonGroup, ToggleButton, Tooltip } from '@mui/material';
import { LightMode, DarkMode, SettingsBrightness } from '@mui/icons-material';

const ThemeToggleButton = () => {
  const { mode, setMode } = useColorScheme();

  const handleModeChange = (
    event: React.MouseEvent<HTMLElement>,
    newMode: 'light' | 'dark' | 'system' | null,
  ) => {
    if (newMode !== null) {
      setMode(newMode);
    }
  };

  return (
    <ToggleButtonGroup
      value={mode}
      exclusive
      onChange={handleModeChange}
      aria-label="theme-mode"
    >
      <Tooltip title="Light Mode">
        <ToggleButton value="light" aria-label="light mode">
          <LightMode />
        </ToggleButton>
      </Tooltip>
      <Tooltip title="System Default">
        <ToggleButton value="system" aria-label="system mode">
          <SettingsBrightness />
        </ToggleButton>
      </Tooltip>
      <Tooltip title="Dark Mode">
        <ToggleButton value="dark" aria-label="dark mode">
          <DarkMode />
        </ToggleButton>
      </Tooltip>
    </ToggleButtonGroup>
  );
};

export default ThemeToggleButton;