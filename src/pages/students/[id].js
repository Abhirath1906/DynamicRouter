import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Card, Spin, Layout, Button, message } from "antd";

const { Header, Content } = Layout;

export default function StudentDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    if (!id) return; 

    fetch("/api/students")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        const found = data.find((s) => s.id == id);
        if (!found) message.error("Student not found");
        setStudent(found);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching student:", err);
        message.error("Failed to load student data");
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <Spin tip="Loading student detail..." />
      </div>
    );

  if (!student) return <p style={{ textAlign: "center" }}>Student not found</p>;

  return (
    <Layout>
      <Header style={{ backgroundColor: "black", color: "white" }}>
        <p style={{ fontWeight: "bold", fontSize: "28px" }}>CIHUYYYY</p>
      </Header>

      <Content style={{ padding: 50,height:"100vh" }}>

        <h1 style={{display:"flex",justifyContent:"center",fontSize:"40px"}}>Student Detail</h1>
        <Card
          title={`Detail Siswa: ${student.name}`}
          bordered
          style={{ maxWidth: 500, margin: "0 auto", borderRadius: 10 }}
        >
          <p><b>ID:</b> {student.id}</p>
          <p><b>NIS:</b> {student.nis}</p>
          <p><b>Kelas:</b> {student.class_name}</p>
          <p><b>Jurusan:</b> {student.major}</p>
          <p><b>Status:</b> {student.status}</p>

          <Button
            type="primary"
            style={{ marginTop: 20 }}
            onClick={() => router.push("/")}
          >
            ← Kembali ke daftar
          </Button>
        </Card>
      </Content>
    </Layout>
  );
}
