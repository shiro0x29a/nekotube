'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Container,
  SimpleGrid,
  Pagination,
  Text,
  Box,
  Loader,
  Center,
  Title,
} from '@mantine/core';
import { VideoCard } from '@/components';
import { useVideos } from '@/hooks/useQueries';

export default function HomePage() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [page, setPage] = useState(1);
  const searchQuery = searchParams?.get('search') || '';

  useEffect(() => {
    const urlPage = parseInt(searchParams?.get('page') || '1', 10);
    if (!isNaN(urlPage)) {
      setPage(urlPage);
    }
  }, [searchParams]);

  const { data, isLoading, error } = useVideos({
    page,
    limit: 12,
    search: searchQuery || undefined,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    const params = new URLSearchParams(searchParams?.toString() || '');
    params.set('page', newPage.toString());
    router.push(`/?${params.toString()}`);
  };

  if (isLoading) {
    return (
      <Center style={{ height: 'calc(100vh - 80px)' }}>
        <Loader size="lg" />
      </Center>
    );
  }

  if (error) {
    return (
      <Center style={{ height: 'calc(100vh - 80px)' }}>
        <Text c="red">{t('common.error')}</Text>
      </Center>
    );
  }

  return (
    <Container py="xl">
      {searchQuery && (
        <Title order={2} mb="lg">
          Search: {searchQuery}
        </Title>
      )}

      {data?.data.length === 0 ? (
        <Center style={{ height: 'calc(100vh - 80px)' }}>
          <Text>{t('common.noResults')}</Text>
        </Center>
      ) : (
        <>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
            {data?.data.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </SimpleGrid>

          {data && data.pagination.totalPages > 1 && (
            <Box mt="xl">
              <Center>
                <Pagination
                  value={page}
                  onChange={handlePageChange}
                  total={data.pagination.totalPages}
                  siblings={1}
                  boundaries={1}
                />
              </Center>
              <Text mt="sm" c="dimmed" ta="center">
                Page {page} of {data.pagination.totalPages} ({data.pagination.total} videos)
              </Text>
            </Box>
          )}
        </>
      )}
    </Container>
  );
}
