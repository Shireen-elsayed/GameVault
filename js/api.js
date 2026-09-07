// API Service: RAWG API wrapper, base URL, key handling, and endpoints

const apiKey = "354eab90ad0f4e17913e3ab170514268";
const apiUrl = "https://api.rawg.io/api";

///Home Page, Popular Right Now,New Releases,Featured Games
async function getHomePageGames(ordering = "-rating", pageSize = 10) {
  const url = `${apiUrl}/games?key=${apiKey}&ordering=${ordering}&page_size=${pageSize}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

//featured
// getHomePageGames("-rating", 10).then((data) => console.log(data.results));
//releases
// getHomePageGames("-released", 10).then((data) => console.log(data.results));
//popular
// getHomePageGames("-added", 10).then((data) => console.log(data.results));

/* ----------------------------------------*/

// game details page
async function gameDetails(gameId) {
    const url = `${apiUrl}/games/${gameId}?key=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

// gameDetails(3498).then((dt) => console.log(dt));

/* ----------------------------------------*/
async function getGames(pageSize = 20, page = 1) {
  const url = `${apiUrl}/games?key=${apiKey}&page_size=${pageSize}&page=${page}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// getGames(20,2).then(game=>console.log(game.results));
/* ----------------------------------------*/

//Home Page,Browse by Genre
async function getGenres() {
  const url = `${apiUrl}/genres?key=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// getGenres().then((game) => {
//     game.results.forEach(genre => {
//         console.log(genre.name);
//     });
// });
/* ----------------------------------------*/


//Home Page,Browse by Platform
async function getPlatforms() {
  const url = `${apiUrl}/platforms?key=${apiKey}`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// getPlatforms().then((game) => {
//     game.results.forEach(platform => {
//         console.log(platform.name);
//     });
// });