import express, { Request, Response } from "express";
import path from "path";

const app = express();

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());

// Portfolio home route
app.get("/", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// API: contact form endpoint
app.post("/api/contact", (req: Request, res: Response) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    res.status(400).json({ success: false, error: "All fields are required." });
    return;
  }
  // Here you can integrate email service (SendGrid, Nodemailer, etc.)
  console.log("Contact form submission:", { name, email, message });
  res.json({ success: true, message: "Message received! I'll get back to you soon." });
});

// API: portfolio metadata
app.get("/api/portfolio", (req: Request, res: Response) => {
  res.json({
    name: "Your Name",
    role: "DevOps & SRE Engineer",
    company: "Kensium Ecommerce",
    skills: [
      "AWS", "Kubernetes", "Docker", "Terraform",
      "Jenkins", "Prometheus", "Grafana", "Helm",
      "ArgoCD", "Linux", "Python", "Bash"
    ],
    stats: {
      uptime: "99.9%",
      experience: "5+ years",
      deployments: "50+"
    }
  });
});

// Fallback — serve index.html for any unknown route (SPA support)
app.get("*", (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

export default app;
