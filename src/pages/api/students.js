export default async function handler(req, res) {
    try {
      const response = await fetch("https://course.summitglobal.id/students");
      const data = await response.json();
  
      // karena struktur API-nya punya "body.data"
      const result = data.body?.data || [];
  
      res.status(200).json(result);
    } catch (error) {
      console.error("API Error:", error);
      res.status(500).json({ error: "Failed to fetch students" });
    }
  }