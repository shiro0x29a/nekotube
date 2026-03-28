'use client';

import { useTranslation } from 'react-i18next';
import { Container, SimpleGrid, Card, Text, Group, Badge, Box, Title, Loader, Center } from '@mantine/core';
import Link from 'next/link';
import { useCategories } from '@/hooks/useQueries';

export default function CategoriesPage() {
  const { t } = useTranslation();
  const { data: categories, isLoading } = useCategories();

  if (isLoading) {
    return (
      <Center style={{ height: 'calc(100vh - 80px)' }}>
        <Loader size="lg" />
      </Center>
    );
  }

  return (
    <Container py="xl">
      <Title order={2} mb="lg">{t('categories.title')}</Title>
      
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
        {categories?.map((category) => (
          <Link href={`/categories/${category.slug}`} key={category.id} style={{ textDecoration: 'none' }}>
            <Card padding="lg" radius="md" withBorder style={{ height: '100%' }}>
              <Group justify="space-between" mb="xs">
                <Title order={4}>{category.name}</Title>
                <Badge variant="light" color="violet" size="lg">
                  {t('categories.videos', { count: category._count?.videos || 0 })}
                </Badge>
              </Group>
              {category.description && (
                <Text size="sm" c="dimmed" lineClamp={2}>
                  {category.description}
                </Text>
              )}
            </Card>
          </Link>
        ))}
      </SimpleGrid>
    </Container>
  );
}
