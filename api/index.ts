import express, { Request, Response } from "express";
import path from "path";

const app = express();

app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.post("/api/contact", (req: Request, res: Response) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    res.status(400).json({ success: false, error: "All fields are required." });
    return;
  }

  console.log("Contact form submission:", { name, email, message });
  res.json({ success: true, message: "Message received! I'll get back to you soon." });
});

app.get("/api/portfolio", (_req: Request, res: Response) => {
  res.json({
    name: "Shanmukha Sai Praneeth",
    role: "Cinematic Interactive Portfolio",
    focus: [
      "Three-dimensional visual storytelling",
      "Motion-first user experience",
      "Cloud-native operations"
    ],
    stats: {
      uptime: "99.9%",
      experience: "5+ years",
      delivery: "high-impact"
    }
  });
});

app.get("*", (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

export default app;
