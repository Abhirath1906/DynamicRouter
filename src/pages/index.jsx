import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Table, Button, Layout, Spin, message } from "antd";

const { Header, Content } = Layout;

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/students")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching students:", err);
        message.error("Gagal memuat data siswa");
        setLoading(false);
      });
  }, []);

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "NIS", dataIndex: "nis", key: "nis" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Class", dataIndex: "class_name", key: "class_name" },
    { title: "Major", dataIndex: "major", key: "major" },
    { title: "Status", dataIndex: "status", key: "status" },
    {
      title: "Action",
      key: "action",
      render: (record) => (
        <Button
          type="primary"
          onClick={() => router.push(`/students/${record.id}`)}
        >
          View Detail
        </Button>
      ),
    },
  ];

  return (
    <Layout>
      <Header style={{ backgroundColor: "black", color: "white" }}>
        <p style={{ fontWeight: "bold", fontSize: "28px" }}>CIHUYYY</p>
      </Header>

      <Content style={{ padding: 50, minHeight: "100vh" }}>
        <h1 style={{fontSize:"40px"}}>Student List</h1>
        {loading ? (
          <Spin tip="Loading students..." />
        ) : (
          <Table
            dataSource={students}
            columns={columns}
            rowKey="id"
            bordered
          />
        )}
      </Content>
    </Layout>
  );
}
