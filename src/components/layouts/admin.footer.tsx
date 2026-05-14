'use client'
import { Layout } from "antd";


const AdminFooter = () =>{
    const { Footer } = Layout;
    return (
        <Footer style={{ textAlign: 'center' }}>
          Food App Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
    )
}
export default AdminFooter;