
import express from "express";
import axios from "axios";
import { JSDOM } from "jsdom";

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/api/scrape", async (req, res) => {
  const keyword = req.query.keyword as string;

  if (!keyword) {
    return res.status(400).json({ error: "Keyword é obrigatória." });
  }

  const url = `https://www.amazon.com/s?k=${encodeURIComponent(keyword)}`;

  try {
    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/114.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    const dom = new JSDOM(response.data);
    const document = dom.window.document;

    const productElements = document.querySelectorAll('[data-component-type="s-search-result"]');
    const products = [];

    productElements.forEach((el) => {
      const title = el.querySelector("h2 a span")?.textContent?.trim() || "Sem título";
      const rating = el.querySelector(".a-icon-alt")?.textContent?.split(" ")[0] || "N/A";
      const reviews = el.querySelector(".a-size-base")?.textContent?.trim() || "0";
      const image = el.querySelector("img")?.getAttribute("src") || "";
      const productUrl = "https://www.amazon.com" + (el.querySelector("h2 a")?.getAttribute("href") || "");

      products.push({ title, rating, reviews, image, productUrl });
    });

    res.json({ keyword, results: products });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar dados da Amazon." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
