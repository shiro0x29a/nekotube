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
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useAuth } from '@/providers/AuthProvider';
import { useRegister } from '@/hooks/useQueries';
import { z } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function RegisterPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { login } = useAuth();
  const registerMutation = useRegister();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      registerSchema.parse(formData);
    } catch (error: any) {
      const fieldErrors: { name?: string; email?: string; password?: string } = {};
      error.errors?.forEach((err: z.ZodIssue) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      const result = await registerMutation.mutateAsync(formData);
      if (result.user) {
        login(result.access_token, result.user);
        notifications.show({
          title: t('auth.registerSuccess'),
          message: `Welcome, ${result.user.name}!`,
          color: 'green',
        });
        router.push('/');
      }
    } catch (error) {
      notifications.show({
        title: t('auth.registerError'),
        message: 'Email already exists',
        color: 'red',
      });
    }
  };

  return (
    <Container size={420} my={40}>
      <Title ta="center" mb="md">
        {t('auth.register')}
      </Title>

      <Paper withBorder shadow="md" p={30} radius="md">
        <form onSubmit={handleSubmit}>
          <TextInput
            label={t('auth.name')}
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.currentTarget.value })}
            error={errors.name}
            mb="md"
          />

          <TextInput
            label={t('auth.email')}
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.currentTarget.value })}
            error={errors.email}
            mb="md"
          />

          <PasswordInput
            label={t('auth.password')}
            placeholder="******"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.currentTarget.value })}
            error={errors.password}
            mb="md"
          />

          <Button type="submit" fullWidth mt="md" loading={registerMutation.isPending}>
            {t('auth.register')}
          </Button>
        </form>

        <Group justify="center" mt="lg">
          <Text size="sm" c="dimmed">
            {t('auth.haveAccount')}
          </Text>
          <Link href="/login">
            <Text size="sm" c="violet" style={{ textDecoration: 'underline' }}>
              {t('auth.login')}
            </Text>
          </Link>
        </Group>
      </Paper>
    </Container>
  );
}
