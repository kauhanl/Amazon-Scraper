
document.getElementById("scrapeBtn").addEventListener("click", async () => {
  const keyword = document.getElementById("keyword").value.trim();
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "Carregando...";

  try {
    const res = await fetch(`http://localhost:3000/api/scrape?keyword=${encodeURIComponent(keyword)}`);
    const data = await res.json();

    if (data.error) {
      resultsDiv.innerHTML = `<p>${data.error}</p>`;
      return;
    }

    resultsDiv.innerHTML = "";
    data.results.forEach((product) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" />
        <h3>${product.title}</h3>
        <p>⭐ ${product.rating} | 📝 ${product.reviews} reviews</p>
        <a href="${product.productUrl}" target="_blank">Ver produto</a>
      `;
      resultsDiv.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    resultsDiv.innerHTML = "<p>Erro ao buscar os dados.</p>";
  }
});
