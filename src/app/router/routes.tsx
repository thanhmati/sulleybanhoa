import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import ErrorBoundary from '../../pages/error/ErrorBoundary';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { AuthGuard } from '@/lib/guards/AuthGuard';
import LandingPage from '@/pages/landing/LandingPage';
import ShopPage from '@/pages/shop/ShopPage';
import ProductDetailPage from '@/pages/shop/ProductDetailPage';
import AboutPage from '@/pages/about/AboutPage';
import ContactPage from '@/pages/contact/ContactPage';
import MainLayout from '../layout/MainLayout';

const NotFoundPage = lazy(() => import('../../pages/error/NotFoundPage'));
const LoginPage = lazy(() => import('@/pages/login/LoginPage'));
const AdminLayout = lazy(() => import('../layout/AdminLayout'));
const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'));
const OrderListPage = lazy(() => import('@/pages/order/OrderListPage'));
const OrderDetailPage = lazy(() =>
  import('@/pages/order/components/OrderDetailPage').then((module) => ({
    default: module.OrderDetailPage,
  })),
);
const UserListPage = lazy(() => import('@/pages/user/UserListPage'));
const FinanceTransactionListPage = lazy(
  () => import('@/pages/finance-transaction/FinanceTransactionPage'),
);
const SettingPage = lazy(() => import('../../pages/setting/SettingPage'));
const ProductListPage = lazy(() => import('../../pages/product/ProductListPage'));
const StoreConfigPage = lazy(() => import('../../pages/setting/components/StoreConfigPage'));
const CategoryManagementPage = lazy(() => import('../../pages/category/CategoryManagementPage'));

export const routes: RouteObject[] = [
  // 🌐 Public routes
  {
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <LandingPage />,
      },
      {
        path: '/shop',
        element: <ShopPage />,
      },
      {
        path: '/product/:slug',
        element: <ProductDetailPage />,
      },
      {
        path: '/about',
        element: <AboutPage />,
      },
      {
        path: '/contact',
        element: <ContactPage />,
      },
    ],
  },

  // 🔓 Login route (public)
  {
    path: '/login',
    element: (
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <Toaster />
        <LoginPage />
      </ThemeProvider>
    ),
  },

  // 🔒 Protected admin routes
  {
    path: '/admin',
    element: (
      <ErrorBoundary>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <Toaster position="top-right" />
          <AuthGuard />
        </ThemeProvider>
      </ErrorBoundary>
    ),
    children: [
      {
        element: <AdminLayout />,
        handle: {
          breadcrumb: 'Quản trị',
        },
        children: [
          { index: true, element: <DashboardPage />, handle: { breadcrumb: 'Bảng điều khiển' } },
          {
            path: 'dashboard',
            element: <DashboardPage />,
            handle: { breadcrumb: 'Bảng điều khiển' },
          },
          {
            path: 'products',
            element: <ProductListPage />,
            handle: { breadcrumb: 'Quản lý sản phẩm' },
          },
          {
            path: 'categories',
            element: <CategoryManagementPage />,
            handle: { breadcrumb: 'Quản lý phân loại' },
          },
          {
            path: 'orders',
            element: <OrderListPage />,
            handle: { breadcrumb: 'Danh sách đơn hàng' },
          },
          {
            path: 'orders/:id',
            element: <OrderDetailPage />,
            handle: { breadcrumb: 'Chi tiết đơn hàng' },
          },
          { path: 'setting', element: <SettingPage />, handle: { breadcrumb: 'Cài đặt' } },
          {
            path: 'store-config',
            element: <StoreConfigPage />,
            handle: { breadcrumb: 'Cửa hàng & Banner' },
          },
          {
            path: 'users',
            element: <UserListPage />,
            handle: { breadcrumb: 'Danh sách người dùng' },
          },
          {
            path: 'finance-transaction',
            element: <FinanceTransactionListPage />,
            handle: { breadcrumb: 'Danh sách thu chi' },
          },
        ],
      },
    ],
  },

  // 🚫 404
  { path: '*', element: <NotFoundPage /> },
];
