
# Amazon Scraper - Backend (Bun)

## Requisitos

- Bun instalado: https://bun.sh/

## Como rodar

```bash
bun install
bun index.ts
```

Servidor será iniciado em `http://localhost:3000/api/scrape`

---

### Exemplo de uso:

```bash
GET /api/scrape?keyword=notebook
```

## Retorno esperado:

```json
{
  "keyword": "notebook",
  "results": [
    {
      "title": "Notebook XYZ",
      "rating": "4.5",
      "reviews": "1234",
      "image": "https://...",
      "productUrl": "https://amazon.com/..."
    }
  ]
}
```

---

## ⚠️ Aviso

A Amazon possui bloqueios contra scraping. Este projeto é apenas para fins educacionais. Use proxies e headers corretos se necessário.
