import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

export const resources = {
  en: {
    translation: {
      common: {
        loading: 'Loading...',
        error: 'Error',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        search: 'Search',
        noResults: 'No results found',
      },
      nav: {
        home: 'Home',
        categories: 'Categories',
        admin: 'Admin Panel',
        login: 'Login',
        register: 'Register',
        logout: 'Logout',
        profile: 'Profile',
      },
      home: {
        title: 'Nekotube',
        subtitle: 'Watch cute cat videos',
        allVideos: 'All Videos',
        views: '{{count}} views',
      },
      categories: {
        title: 'Categories',
        videos: '{{count}} videos',
      },
      auth: {
        login: 'Login',
        register: 'Register',
        email: 'Email',
        password: 'Password',
        name: 'Name',
        dontHaveAccount: "Don't have an account?",
        haveAccount: 'Already have an account?',
        loginSuccess: 'Login successful',
        registerSuccess: 'Registration successful',
        loginError: 'Login failed',
        registerError: 'Registration failed',
      },
      admin: {
        title: 'Admin Panel',
        addVideo: 'Add Video',
        editVideo: 'Edit Video',
        videos: 'Videos',
        title: 'Title',
        description: 'Description',
        url: 'Video URL',
        thumbnail: 'Thumbnail URL',
        category: 'Category',
        tags: 'Tags',
        duration: 'Duration (seconds)',
        videoAdded: 'Video added successfully',
        videoUpdated: 'Video updated successfully',
        videoDeleted: 'Video deleted successfully',
      },
      theme: {
        system: 'System',
        light: 'Light',
        dark: 'Dark',
      },
      video: {
        views: '{{count}} views',
        duration: '{{minutes}}:{{seconds}}',
      },
    },
  },
  ru: {
    translation: {
      common: {
        loading: 'Загрузка...',
        error: 'Ошибка',
        save: 'Сохранить',
        cancel: 'Отмена',
        delete: 'Удалить',
        edit: 'Редактировать',
        search: 'Поиск',
        noResults: 'Ничего не найдено',
      },
      nav: {
        home: 'Главная',
        categories: 'Категории',
        admin: 'Админ панель',
        login: 'Войти',
        register: 'Регистрация',
        logout: 'Выйти',
        profile: 'Профиль',
      },
      home: {
        title: 'Nekotube',
        subtitle: 'Смотри милые видео с котиками',
        allVideos: 'Все видео',
        views: '{{count}} просмотров',
      },
      categories: {
        title: 'Категории',
        videos: '{{count}} видео',
      },
      auth: {
        login: 'Вход',
        register: 'Регистрация',
        email: 'Email',
        password: 'Пароль',
        name: 'Имя',
        dontHaveAccount: 'Нет аккаунта?',
        haveAccount: 'Уже есть аккаунт?',
        loginSuccess: 'Вход успешен',
        registerSuccess: 'Регистрация успешна',
        loginError: 'Ошибка входа',
        registerError: 'Ошибка регистрации',
      },
      admin: {
        title: 'Админ панель',
        addVideo: 'Добавить видео',
        editVideo: 'Редактировать видео',
        videos: 'Видео',
        title: 'Название',
        description: 'Описание',
        url: 'URL видео',
        thumbnail: 'URL превью',
        category: 'Категория',
        tags: 'Теги',
        duration: 'Длительность (секунды)',
        videoAdded: 'Видео добавлено',
        videoUpdated: 'Видео обновлено',
        videoDeleted: 'Видео удалено',
      },
      theme: {
        system: 'Системная',
        light: 'Светлая',
        dark: 'Тёмная',
      },
      video: {
        views: '{{count}} просмотров',
        duration: '{{minutes}}:{{seconds}}',
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
