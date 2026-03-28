'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Container,
  Paper,
  Title,
  Text,
  TextInput,
  PasswordInput,
  Button,
  Group,
  Notification,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useAuth } from '@/providers/AuthProvider';
import { useLogin } from '@/hooks/useQueries';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { login } = useAuth();
  const loginMutation = useLogin();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      loginSchema.parse(formData);
    } catch (error: any) {
      const fieldErrors: { email?: string; password?: string } = {};
      error.errors?.forEach((err: z.ZodIssue) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      const result = await loginMutation.mutateAsync(formData);
      if (result.user) {
        login(result.access_token, result.user);
        notifications.show({
          title: t('auth.loginSuccess'),
          message: `Welcome back, ${result.user.name}!`,
          color: 'green',
        });
        router.push('/');
      } else {
        notifications.show({
          title: t('auth.loginError'),
          message: result.message || 'Invalid credentials',
          color: 'red',
        });
      }
    } catch (error) {
      notifications.show({
        title: t('auth.loginError'),
        message: 'An error occurred',
        color: 'red',
      });
    }
  };

  return (
    <Container size={420} my={40}>
      <Title ta="center" mb="md">
        {t('auth.login')}
      </Title>

      <Paper withBorder shadow="md" p={30} radius="md">
        <form onSubmit={handleSubmit}>
          <TextInput
            label={t('auth.email')}
            placeholder="admin@nekotube.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.currentTarget.value })}
            error={errors.email}
            mb="md"
          />

          <PasswordInput
            label={t('auth.password')}
            placeholder="admin123"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.currentTarget.value })}
            error={errors.password}
            mb="md"
          />

          <Button type="submit" fullWidth mt="md" loading={loginMutation.isPending}>
            {t('auth.login')}
          </Button>
        </form>

        <Group justify="center" mt="lg">
          <Text size="sm" c="dimmed">
            {t('auth.dontHaveAccount')}
          </Text>
          <Link href="/register">
            <Text size="sm" c="violet" style={{ textDecoration: 'underline' }}>
              {t('auth.register')}
            </Text>
          </Link>
        </Group>

        <Text size="xs" c="dimmed" ta="center" mt="lg">
          Demo: admin@nekotube.com / admin123
        </Text>
      </Paper>
    </Container>
  );
}
