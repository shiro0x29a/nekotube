'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import {
  Container,
  Title,
  Button,
  Table,
  ActionIcon,
  Modal,
  TextInput,
  Textarea,
  Select,
  MultiSelect,
  Group,
  Box,
  Loader,
  Center,
  Image,
  Badge,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-react';
import { useVideos, useCategories, useTags, useCreateVideo, useUpdateVideo, useDeleteVideo } from '@/hooks/useQueries';
import { useAuth } from '@/providers/AuthProvider';
import type { Video } from '@/types';

export default function AdminPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { isAdmin, isAuthenticated } = useAuth();
  const [modalOpened, setModalOpened] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    url: '',
    thumbnail: '',
    categoryId: '',
    tagIds: [] as string[],
    duration: '',
  });

  const { data: videosData, isLoading: videosLoading } = useVideos({ limit: 100 });
  const { data: categories } = useCategories();
  const { data: tags } = useTags();
  const createMutation = useCreateVideo();
  const updateMutation = useUpdateVideo();
  const deleteMutation = useDeleteVideo();

  const videos = videosData?.data || [];

  const openCreateModal = () => {
    setEditingVideo(null);
    setFormData({
      title: '',
      description: '',
      url: '',
      thumbnail: '',
      categoryId: '',
      tagIds: [],
      duration: '',
    });
    setModalOpened(true);
  };

  const openEditModal = (video: Video) => {
    setEditingVideo(video);
    setFormData({
      title: video.title,
      description: video.description || '',
      url: video.url,
      thumbnail: video.thumbnail || '',
      categoryId: video.categoryId,
      tagIds: video.tags.map((t) => t.id),
      duration: video.duration?.toString() || '',
    });
    setModalOpened(true);
  };

  const handleSubmit = async () => {
    try {
      if (editingVideo) {
        await updateMutation.mutateAsync({
          id: editingVideo.id,
          video: {
            ...formData,
            duration: formData.duration ? parseInt(formData.duration, 10) : undefined,
          },
        });
        notifications.show({
          title: t('admin.videoUpdated'),
          color: 'green',
        });
      } else {
        await createMutation.mutateAsync({
          ...formData,
          duration: formData.duration ? parseInt(formData.duration, 10) : undefined,
        });
        notifications.show({
          title: t('admin.videoAdded'),
          color: 'green',
        });
      }
      setModalOpened(false);
    } catch (error) {
      notifications.show({
        title: 'Error',
        message: 'Something went wrong',
        color: 'red',
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    try {
      await deleteMutation.mutateAsync(id);
      notifications.show({
        title: t('admin.videoDeleted'),
        color: 'green',
      });
    } catch (error) {
      notifications.show({
        title: 'Error',
        message: 'Something went wrong',
        color: 'red',
      });
    }
  };

  if (!isAuthenticated || !isAdmin) {
    return (
      <Container py="xl">
        <Center>
          <Box ta="center">
            <Title mb="md">Access Denied</Title>
            <Text mb="lg">You need to be an admin to access this page.</Text>
            <Button onClick={() => router.push('/login')}>Login</Button>
          </Box>
        </Center>
      </Container>
    );
  }

  if (videosLoading) {
    return (
      <Center style={{ height: 'calc(100vh - 80px)' }}>
        <Loader size="lg" />
      </Center>
    );
  }

  return (
    <Container py="xl" size="xl">
      <Group justify="space-between" mb="lg">
        <Title>{t('admin.title')}</Title>
        <Button leftSection={<IconPlus size={18} />} onClick={openCreateModal}>
          {t('admin.addVideo')}
        </Button>
      </Group>

      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Thumbnail</Table.Th>
            <Table.Th>{t('admin.title')}</Table.Th>
            <Table.Th>{t('admin.category')}</Table.Th>
            <Table.Th>{t('admin.tags')}</Table.Th>
            <Table.Th>Views</Table.Th>
            <Table.Th>Actions</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {videos.map((video) => (
            <Table.Tr key={video.id}>
              <Table.Td>
                <Image
                  src={video.thumbnail || 'https://placekitten.com/100/60'}
                  alt={video.title}
                  width={100}
                  height={60}
                  radius="sm"
                />
              </Table.Td>
              <Table.Td>{video.title}</Table.Td>
              <Table.Td>
                <Badge>{video.category.name}</Badge>
              </Table.Td>
              <Table.Td>
                <Group gap="xs">
                  {video.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag.id} variant="outline" size="sm">
                      {tag.name}
                    </Badge>
                  ))}
                </Group>
              </Table.Td>
              <Table.Td>{video.views.toLocaleString()}</Table.Td>
              <Table.Td>
                <Group gap="xs">
                  <ActionIcon
                    variant="subtle"
                    color="blue"
                    onClick={() => openEditModal(video)}
                  >
                    <IconEdit size={18} />
                  </ActionIcon>
                  <ActionIcon
                    variant="subtle"
                    color="red"
                    onClick={() => handleDelete(video.id)}
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title={editingVideo ? t('admin.editVideo') : t('admin.addVideo')}
        size="lg"
      >
        <Box>
          <TextInput
            label={t('admin.title')}
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.currentTarget.value })
            }
            mb="md"
          />

          <Textarea
            label={t('admin.description')}
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.currentTarget.value })
            }
            mb="md"
          />

          <TextInput
            label={t('admin.url')}
            value={formData.url}
            onChange={(e) =>
              setFormData({ ...formData, url: e.currentTarget.value })
            }
            placeholder="https://www.youtube.com/embed/..."
            mb="md"
          />

          <TextInput
            label={t('admin.thumbnail')}
            value={formData.thumbnail}
            onChange={(e) =>
              setFormData({ ...formData, thumbnail: e.currentTarget.value })
            }
            mb="md"
          />

          <Select
            label={t('admin.category')}
            data={categories?.map((c) => ({ value: c.id, label: c.name })) || []}
            value={formData.categoryId}
            onChange={(value) =>
              setFormData({ ...formData, categoryId: value || '' })
            }
            mb="md"
          />

          <MultiSelect
            label={t('admin.tags')}
            data={tags?.map((t) => ({ value: t.id, label: t.name })) || []}
            value={formData.tagIds}
            onChange={(value) =>
              setFormData({ ...formData, tagIds: value as string[] })
            }
            mb="md"
          />

          <TextInput
            label={t('admin.duration')}
            value={formData.duration}
            onChange={(e) =>
              setFormData({ ...formData, duration: e.currentTarget.value })
            }
            type="number"
            mb="md"
          />

          <Group justify="flex-end" mt="lg">
            <Button variant="subtle" onClick={() => setModalOpened(false)}>
              {t('common.cancel')}
            </Button>
            <Button onClick={handleSubmit} loading={createMutation.isPending || updateMutation.isPending}>
              {t('common.save')}
            </Button>
          </Group>
        </Box>
      </Modal>
    </Container>
  );
}
