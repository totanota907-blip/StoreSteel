liimport express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "StoreSteel", timestamp: new Date().toISOString() });
  });

  // AI Shopping & Interior Decor Advisor Endpoint (Server-Side Gemini API)
  app.post("/api/ai/advisor", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "Gemini API key is not configured.",
          reply: "مرحباً بك في StoreSteel! مساعد الذكاء الاصطناعي يستشير كتالوج منتجاتنا لمساعدتك. للبحث عن أفكار ديكور وأثاث معدني، اختر من المنتجات المعروضة أو اطلب توصية خاصة."
        });
      }

      const { prompt, language = "ar", productContext } = req.body;

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are StoreSteel AI Advisor (مساعد StoreSteel الذكي للديكور والتسوق), an expert interior design and product recommendation assistant for StoreSteel e-commerce platform.
StoreSteel specializes in premium modern home decor, steel & metal furniture, lighting, luxury accessories, and interior design solutions.
Respond in ${language === "ar" ? "Arabic (اللغة العربية)" : "English"} with a polite, luxury tone, providing practical home styling ideas and suggesting StoreSteel products. Keep answers structured, concise, and helpful with bullet points.
Context products available: ${JSON.stringify(productContext || [])}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          {
            role: "user",
            parts: [{ text: `${systemInstruction}\n\nUser Question: ${prompt}` }]
          }
        ]
      });

      const reply = response.text || "أهلاً بك في StoreSteel. يسعدنا مساعدتك في اختيار أجمل الديكورات والأثاث العصري.";
      return res.json({ reply });

    } catch (error: any) {
      console.error("AI Advisor Error:", error);
      return res.status(500).json({
        error: "Failed to generate AI advice",
        reply: "عذراً، حدث خطأ مؤقت في التواصل مع المساعد الذكي. يمكنك تصفح المنتجات والتواصل المباشر مع البائع."
      });
    }
  });

  // Serve static promo links endpoint for easy redirection & tracking
  app.get("/api/links", (req, res) => {
    res.json({
      wordpressStore: "https://httpsmatjardecorationcomcomm1.wordpress.com/",
      tiktok: "https://www.tiktok.com/@dragonne7ui?_r=1&_t=ZS-98Kk6vIPeqH",
      facebookMarketplace: "https://www.facebook.com/marketplace/profile/100001514029264/?ref=permalink&mibextid=dXMIcH",
      temuPromotion: "https://temu.to/k/e9n8ff7hqdr"
    });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StoreSteel Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
