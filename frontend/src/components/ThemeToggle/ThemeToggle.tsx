'use client';

import { useTranslation } from 'react-i18next';
import { Menu, ActionIcon } from '@mantine/core';
import { IconSun, IconMoon, IconDeviceLaptop } from '@tabler/icons-react';
import { useTheme } from '@/providers/ThemeProvider';

export function ThemeToggle() {
  const { t } = useTranslation();
  const { theme, setTheme, resolvedTheme } = useTheme();

  return (
    <Menu position="bottom-end" shadow="md" width={200}>
      <Menu.Target>
        <ActionIcon variant="subtle" size="lg">
          {resolvedTheme === 'dark' ? <IconMoon size={20} /> : <IconSun size={20} />}
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item
          leftSection={<IconDeviceLaptop size={14} />}
          active={theme === 'system'}
          onClick={() => setTheme('system')}
        >
          {t('theme.system')}
        </Menu.Item>
        <Menu.Item
          leftSection={<IconSun size={14} />}
          active={theme === 'light'}
          onClick={() => setTheme('light')}
        >
          {t('theme.light')}
        </Menu.Item>
        <Menu.Item
          leftSection={<IconMoon size={14} />}
          active={theme === 'dark'}
          onClick={() => setTheme('dark')}
        >
          {t('theme.dark')}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
