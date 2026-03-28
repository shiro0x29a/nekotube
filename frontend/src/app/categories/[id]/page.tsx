'use client';

import { useTranslation } from 'react-i18next';
import { useParams } from 'next/navigation';
import { Container, SimpleGrid, Title, Loader, Center } from '@mantine/core';
import { VideoCard } from '@/components';
import { useCategory } from '@/hooks/useQueries';

export default function CategoryPage() {
  const { t } = useTranslation();
  const params = useParams();
  const id = params.id as string;
  const { data: category, isLoading } = useCategory(id);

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
      <Title order={2} mb="lg">{category.name}</Title>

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
