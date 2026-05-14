import AdminContent from "@/components/layouts/admin.content";
import AdminFooter from "@/components/layouts/admin.footer";
import AdminHeader from "@/components/layouts/admin.header";
import AdminSidebar from "@/components/layouts/admin.sidebar";
import { Layout } from "antd";

const AdminLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
    return (
  <Layout>
        <AdminSidebar />
      <Layout>
            <AdminHeader />
            <AdminContent>{children}</AdminContent>
            <AdminFooter />
      </Layout>
    </Layout>
    )       
}
export default AdminLayout;