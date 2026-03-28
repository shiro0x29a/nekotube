'use client';

import { useParams } from 'next/navigation';
import {
  Container,
  Title,
  Text,
  Group,
  Badge,
  Box,
  Loader,
  Center,
  AspectRatio,
} from '@mantine/core';
import { IconEye } from '@tabler/icons-react';
import { useVideo } from '@/hooks/useQueries';
import { useRouter } from 'next/navigation';

export default function VideoPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { data: video, isLoading } = useVideo(id);

  if (isLoading) {
    return (
      <Center style={{ height: 'calc(100vh - 80px)' }}>
        <Loader size="lg" />
      </Center>
    );
  }

  if (!video) {
    return (
      <Container py="xl">
        <Center>
          <Text>Video not found</Text>
        </Center>
      </Container>
    );
  }

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCategoryClick = () => {
    router.push(`/categories/${video.category?.id || ''}`);
  };

  return (
    <Container py="xl" size="lg">
      <AspectRatio ratio={16 / 9} mb="lg">
        <iframe
          src={video.url}
          title={video.title}
          allowFullScreen
          style={{ border: 'none', borderRadius: '8px' }}
        />
      </AspectRatio>

      <Title order={2} mb="md">
        {video.title}
      </Title>

      <Group mb="lg" gap="sm">
        <Badge
          variant="light"
          color="violet"
          size="lg"
          style={{ cursor: 'pointer' }}
          onClick={handleCategoryClick}
        >
          {video.category?.name || 'Unknown'}
        </Badge>
      </Group>

      <Group gap="xl" mb="lg">
        <Group gap="xs">
          <IconEye size={18} />
          <Text>{video.views.toLocaleString()} views</Text>
        </Group>
        {video.duration && (
          <Text>Duration: {formatDuration(video.duration)}</Text>
        )}
      </Group>

      {video.description && (
        <Box>
          <Title order={4} mb="sm">Description</Title>
          <Text>{video.description}</Text>
        </Box>
      )}
    </Container>
  );
}
