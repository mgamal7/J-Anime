// fetch('https://api.jikan.moe/v4/anime?page=1')
// 	.then(res => res.json())
// 	.then(json => {
// 		// This gives you the first 25 anime
// 		console.log(json.data);

// 		// To get the next set, you would fetch page=2, then page=3...
// 		console.log("Current Page:", json.pagination.current_page);
// 		console.log("Has Next Page?:", json.pagination.has_next_page);
// 	})
// 	.catch(err => console.error(err));

// cool ones up there

//
//
//

// const url = 'https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=0';

// fetch(url)
// 	.then(res => res.json())
// 	.then(json => {
// 		json.data.forEach(anime => {
// 			console.log(anime.attributes.canonicalTitle);
// 		});
// 	})
// 	.catch(err => console.error("Kitsu Error:", err));

//  nice one as well //

//
//
//
//
//

// const urls = [
// 	'https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=0',
// 	'https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=20',
// 	'https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=40',
// 	'https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=60',
// 	'https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=80'
// ];

// // Map the URLs into an array of fetch promises
// Promise.all(urls.map(url => fetch(url).then(res => res.json())))
// 	.then(allResults => {
// 		const combinedList = allResults.flatMap(result => result.data);

// 		combinedList.forEach(anime => {
// 			// 1. Get the Title
// 			const title = anime.attributes.canonicalTitle;

// 			// 2. Get the Large Poster URL
// 			// Using ?. (optional chaining) in case an anime is missing an image
// 			const poster = anime.attributes.posterImage?.large;

// 			console.log("Title:", title);
// 		});
// 	})
// 	.catch(err => console.error("Error:", err));
// // the bestt //

const pageOne = document.querySelector(`.pageOne`);
const pageTwo = document.querySelector(".pageTwo");
const navBarTwo = document.querySelector(".navbarTwo");
const fullWebBtn = document.querySelector(`.full-web`);

let currentIndex = 0;
let wholeAnotherContainer = document.querySelector(".wholeAnotherContainer");
let containerImage = document.querySelector(`.imgContainer`);
let clickright = document.querySelector(`.click-right`);
let clickleft = document.querySelector(`.click-left`);
let mainBtn = document.querySelectorAll(".main-btn");
let mostPopular = document.querySelector(".mostPopularOnes");
let topAiring = document.querySelector(".top-airing");
let completedOnes = document.querySelector(".completedOnes");
let trendingrow = document.querySelector(`.trending-row`);

let loginBtn = document.querySelector(".loginBtn");

mainBtn.forEach((btn) => {
  btn.addEventListener("click", function () {
    loginBtn.classList.toggle("is-visible");
    if (loginBtn.classList.contains("is-visible")) {
      loginBtn.style.setProperty("display", "flex", "important");
      wholeAnotherContainer.style.setProperty("filter", "blur(10px)");
    } else {
      loginBtn.style.setProperty("display", "none", "important");
      wholeAnotherContainer.style.setProperty("filter", "blur(0px)");
    }
  });
});

const urls = [
  "https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=0",
  "https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=20",
  "https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=40",
  "https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=60",
  "https://kitsu.io/api/edge/anime?page[limit]=20&page[offset]=80",
];
const unpacking_all = await Promise.all(
  urls.map((url) => fetch(url).then((res) => res.json())),
);
const allAnimes = unpacking_all.flatMap((item) => item.data);

let newThing = allAnimes.map((anime) => anime.attributes.averageRating);
console.log(newThing.sort((a, b) => a - b));

let theTrending = function () {
  let newFilter = allAnimes.filter(
    (ele) => ele.attributes.popularityRank >= 5689,
  );

  trendingrow.innerHTML = ``;
  for (let i = 0; i < newFilter.length; i++) {
    trendingrow.innerHTML += `
 <div class="col-lg-2 col-md-4 col-sm-6 position-relative">
						<p class="text-light">${newFilter[i].attributes.canonicalTitle}</p>
						<img class="img-fluid" src="${newFilter[i].attributes.posterImage.small}" alt="Naruto">
					</div>
 
  `;
  }
};
theTrending();

topAiring.innerHTML = "";
let theTopAiring = function () {
  let newFilter = allAnimes.filter((ele) => ele.attributes.averageRating < 80);
  for (let i = 0; i < 5; i++) {
    topAiring.innerHTML += `
	   <div class="container-animes">
						  <img src="${newFilter[i].attributes.posterImage.small}" alt="">
						  <p>${newFilter[i].attributes.canonicalTitle} </p>
					  </div>
	  
	  `;
  }
};
theTopAiring();

mostPopular.innerHTML = "";
let theMostPopular = function () {
  let newFilter = allAnimes.filter(
    (ele) => ele.attributes.popularityRank >= 5000,
  );
  for (let i = 0; i < 5; i++) {
    mostPopular.innerHTML += `
 <div class="container-animes">
						<img src="${newFilter[i].attributes.posterImage.small}" alt="">
						<p>${newFilter[i].attributes.canonicalTitle} </p>
					</div>
  `;
  }
};
theMostPopular();

completedOnes.innerHTML = ``;
let theCompleted = function () {
  let newFilter = allAnimes.filter(
    (ele) => ele.attributes.status == "finished",
  );
  for (let i = 0; i < 5; i++) {
    completedOnes.innerHTML += `
 <div class="container-animes">
						<img src="${newFilter[i].attributes.posterImage.small}" alt="">
						<p>${newFilter[i].attributes.canonicalTitle} </p>
					</div>
					`;
  }
};
theCompleted();

fullWebBtn.addEventListener("click", function () {
  pageOne.style.display = "none";
  pageTwo.style.setProperty("display", "block", "important");
  navBarTwo.style.background = "rgb(0,0,0,5)";
  document.body.style.backgroundImage = "none";
  wholeAnotherContainer.style.backgroundImage = "none";
});

let therightclick = clickright.addEventListener("click", function () {
  let newFilter = allAnimes.filter(
    (ele) => ele.attributes.favoritesCount > 1000,
  );
  currentIndex = currentIndex >= newFilter.length - 1 ? 1 : currentIndex + 1;
  containerImage.innerHTML = `<img src="${
    newFilter[currentIndex].attributes.coverImage?.large ||
    newFilter[currentIndex].attributes.posterImage?.large ||
    "fallback-image.jpg"
  }" alt="">
				<aside class="d-grid col-6 ">
					<div class="main-title navbar-brand fs-5 ">#${currentIndex} Spotlight</div>
					<div class="anime-name my-3 fs-2">${newFilter[currentIndex].attributes.canonicalTitle}</div>
					<p class="paragraphs text-white-50">${newFilter[currentIndex].attributes.synopsis.slice(0, 150)}...</p>
					<div class="watch-btns d-flex">
						<button class="watch-now rounded-pill col-lg-4 col-md-2 col-sm-3 me-3 border-0">Watch
							Now</button>
						<button
							class="watch-now rounded-pill col-lg-4 col-md-2 col-sm-3 ms-3 border-0 ">Details</button>
					</div>
				</aside>`;
});

let theleftclick = clickleft.addEventListener("click", function () {
  let newFilter = allAnimes.filter(
    (ele) => ele.attributes.favoritesCount > 1000,
  );
  currentIndex = currentIndex <= 1 ? newFilter.length - 1 : currentIndex - 1;
  containerImage.innerHTML = `<img src="${
    newFilter[currentIndex].attributes.coverImage?.large ||
    newFilter[currentIndex].attributes.posterImage?.large ||
    "fallback-image.jpg"
  }" alt="">
				<aside class="d-grid col-6 ">
					<div class="main-title navbar-brand fs-5 ">#${currentIndex} Spotlight</div>
					<div class="anime-name my-3 fs-2">${newFilter[currentIndex].attributes.canonicalTitle}</div>
					<p class="paragraphs text-white-50">${newFilter[currentIndex].attributes.synopsis.slice(0, 150)}...</p>
					<div class="watch-btns d-flex">
						<button class="watch-now rounded-pill col-lg-4 col-md-2 col-sm-3 me-3 border-0">Watch
							Now</button>
						<button
							class="watch-now rounded-pill col-lg-4 col-md-2 col-sm-3 ms-3 border-0 ">Details</button>
					</div>
				</aside>`;
});
