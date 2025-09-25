import DashboardLayout from '@/modules/dashboard/layouts/Dashboard.Layout';

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return <DashboardLayout>{children}</DashboardLayout>;
};

export default layout;
