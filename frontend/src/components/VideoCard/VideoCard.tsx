'use client';

import { useTranslation } from 'react-i18next';
import { Card, Image, Text, Group, Badge, Box } from '@mantine/core';
import { IconEye } from '@tabler/icons-react';
import Link from 'next/link';
import type { Video } from '@/types';
import { useRouter } from 'next/navigation';

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const { t } = useTranslation();
  const router = useRouter();

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    }
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  const getYouTubeThumbnail = (url: string) => {
    const match = url.match(/(?:youtube\.com\/embed\/|youtu\.be\/)([^?&]+)/);
    if (match) {
      return `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg`;
    }
    return video.thumbnail || 'https://placekitten.com/640/360';
  };

  const handleCategoryClick = (e: React.MouseEvent, categoryId: string) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/categories/${categoryId}`);
  };

  return (
    <Link href={`/video/${video.id}`} style={{ textDecoration: 'none' }}>
      <Card padding="xs" radius="md" withBorder style={{ height: '100%' }}>
        <Box style={{ position: 'relative' }}>
          <Image
            src={getYouTubeThumbnail(video.url)}
            alt={video.title}
            radius="md"
            style={{ aspectRatio: '16/9', objectFit: 'cover' }}
          />
          {video.duration && (
            <Box
              style={{
                position: 'absolute',
                bottom: 8,
                right: 8,
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                color: 'white',
                padding: '2px 6px',
                borderRadius: 4,
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {formatDuration(video.duration)}
            </Box>
          )}
        </Box>

        <Card.Section mt="xs" px="xs">
          <Text fw={500} lineClamp={2} style={{ minHeight: 40 }}>
            {video.title}
          </Text>

          <Group mt="xs" gap="xs">
            <Badge
              variant="light"
              color="violet"
              size="sm"
              style={{ cursor: 'pointer' }}
              onClick={(e) => handleCategoryClick(e, video.category?.id || '')}
            >
              {video.category?.name || 'Unknown'}
            </Badge>
          </Group>

          <Group mt="xs" gap="xs">
            <IconEye size={14} />
            <Text size="sm" c="dimmed">
              {formatViews(video.views)} {t('video.views', { count: video.views })}
            </Text>
          </Group>
        </Card.Section>
      </Card>
    </Link>
  );
}
