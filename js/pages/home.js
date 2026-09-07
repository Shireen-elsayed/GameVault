//--------Hero Section-----------

// => background image
async function initHero() {
  try {
    const data = await getHomePageGames("-rating", 100);
    let i = Math.floor(Math.random() * data.results.length);
    const reqGame = data.results[i];
    const heroSec = document.querySelector(".hero-sec");
    const heroH1 = document.querySelector(".hero-sec h1");
    const genres = reqGame.genres.map((genre) => genre.name).join(" · ");
    const detailedGame = await gameDetails(reqGame.id);

    const rawDesc = detailedGame.description_raw || "No Description Available.";
    const shortDescription =
      rawDesc.length > 150
        ? rawDesc.slice(0, 150) + "..."
        : rawDesc;


    heroH1.textContent = reqGame.name;
    document.querySelector(".desc").textContent = shortDescription;
    document.querySelector(".rate").textContent = reqGame.rating;
    document.querySelector(".span-year").textContent = new Date(
      reqGame.released,
    ).getFullYear();
    document.querySelector(".genres").textContent = genres;

    console.log(reqGame);
    console.log(detailedGame);

    heroSec.style.backgroundImage = `var(--gradient-hero-overlay),var(--gradient-hero),url("${reqGame.background_image}")`;
  } catch (e) {
    console.error("Failed to load Hero Background", e);
  }
}

document.addEventListener("DOMContentLoaded", initHero);
