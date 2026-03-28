'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Group,
  Button,
  Text,
  ActionIcon,
  Menu,
  Avatar,
  Box,
} from '@mantine/core';
import { IconSearch, IconUser, IconLogout, IconSettings } from '@tabler/icons-react';
import Link from 'next/link';
import { useAuth } from '@/providers/AuthProvider';
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle';
import { SearchModal } from '@/components/SearchModal/SearchModal';

export function Header() {
  const { t } = useTranslation();
  const { isAuthenticated, user, isAdmin, logout } = useAuth();
  const [searchOpened, setSearchOpened] = useState(false);

  return (
    <>
      <Box component="header" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
        <Group justify="space-between" p="md">
          <Group>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Text size="xl" fw={700} c="violet">
                🐱 Nekotube
              </Text>
            </Link>
          </Group>

          <Group>
            <ActionIcon
              variant="subtle"
              size="lg"
              onClick={() => setSearchOpened(true)}
              aria-label={t('common.search')}
            >
              <IconSearch size={20} />
            </ActionIcon>

            <Link href="/categories" style={{ textDecoration: 'none' }}>
              <Button variant="subtle">{t('nav.categories')}</Button>
            </Link>

            {isAdmin && (
              <Link href="/admin" style={{ textDecoration: 'none' }}>
                <Button variant="subtle" color="violet">
                  <IconSettings size={18} style={{ marginRight: 8 }} />
                  {t('nav.admin')}
                </Button>
              </Link>
            )}

            <ThemeToggle />

            {isAuthenticated ? (
              <Menu position="bottom-end" shadow="md" width={200}>
                <Menu.Target>
                  <ActionIcon variant="subtle" size="lg">
                    <Avatar size="sm" color="violet" radius="xl">
                      {user?.name.charAt(0).toUpperCase()}
                    </Avatar>
                  </ActionIcon>
                </Menu.Target>

                <Menu.Dropdown>
                  <Menu.Item leftSection={<IconUser size={14} />}>
                    {user?.name}
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item
                    leftSection={<IconLogout size={14} />}
                    onClick={logout}
                    color="red"
                  >
                    {t('nav.logout')}
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            ) : (
              <Group>
                <Link href="/login" style={{ textDecoration: 'none' }}>
                  <Button variant="subtle">{t('nav.login')}</Button>
                </Link>
                <Link href="/register" style={{ textDecoration: 'none' }}>
                  <Button color="violet">{t('nav.register')}</Button>
                </Link>
              </Group>
            )}
          </Group>
        </Group>
      </Box>

      <SearchModal opened={searchOpened} onClose={() => setSearchOpened(false)} />
    </>
  );
}
