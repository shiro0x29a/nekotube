'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, TextInput, Button, Group, Stack, Box, Text } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';

interface SearchModalProps {
  opened: boolean;
  onClose: () => void;
}

export function SearchModal({ opened, onClose }: SearchModalProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery.trim())}`);
      onClose();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={t('common.search')}
      centered
      size="md"
    >
      <Stack>
        <TextInput
          placeholder={t('common.search')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.currentTarget.value)}
          onKeyDown={handleKeyDown}
          leftSection={<IconSearch size={16} />}
          size="lg"
          autoFocus
        />
        <Group justify="flex-end">
          <Button variant="subtle" onClick={onClose}>
            {t('common.cancel')}
          </Button>
          <Button onClick={handleSearch} disabled={!searchQuery.trim()}>
            {t('common.search')}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
