'use client';

import { useTranslation } from 'react-i18next';
import { useParams } from 'next/navigation';
import { Container, SimpleGrid, Title, Text, Loader, Center, Box, Badge } from '@mantine/core';
import { VideoCard } from '@/components';
import { useCategoryBySlug } from '@/hooks/useQueries';

export default function CategoryPage() {
  const { t } = useTranslation();
  const params = useParams();
  const slug = params.slug as string;
  const { data: category, isLoading } = useCategoryBySlug(slug);

  if (isLoading) {
    return (
      <Center style={{ height: 'calc(100vh - 80px)' }}>
        <Loader size="lg" />
      </Center>
    );
  }

  if (!category) {
    return (
      <Container py="xl">
        <Center>
          <Text>Category not found</Text>
        </Center>
      </Container>
    );
  }

  return (
    <Container py="xl">
      <Box mb="lg">
        <Title order={2}>{category.name}</Title>
        {category.description && (
          <Text mt="sm" c="dimmed">{category.description}</Text>
        )}
      </Box>

      {category.videos && category.videos.length > 0 ? (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
          {category.videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </SimpleGrid>
      ) : (
        <Center>
          <Text>{t('common.noResults')}</Text>
        </Center>
      )}
    </Container>
  );
}
