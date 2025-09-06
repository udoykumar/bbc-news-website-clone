const cetegoriesContainer = document.getElementById("cetegories-container");
let newsContainer = document.getElementById("news-container");
const bookmarkContainer = document.getElementById("bookmarkContainer");

const loadCetegoriesData = () => {
  const url = "https://news-api-fs.vercel.app/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const ceteData = data.categories;
      displayCetegories(ceteData);
    })
    .catch((err) => {
      console.log(err);
    });
};

const loadNewsData = (id) => {
  fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
    .then((res) => res.json())
    .then((news) => displayNews(news.articles))
    .catch((err) => {
      console.log(err);
    });
};

const displayNews = (bbcnews) => {
  // console.log(bbcnews);
  newsContainer.innerHTML = "";
  bbcnews.forEach((news) => {
    newsContainer.innerHTML += `
            <div class="space-y-2 p-3 border-2 border-gray-300 rounded-md">
                <img class="mx-auto" src="${news.image.srcset[8].url}" alt="">
                <div id="${news.id}">
                    <h1 class="text-2xl font-bold ">${news.title}</h1>
                    <h4 class="">${
                      news.description ? news.description : ""
                    }</h4>
                    <p> ${news.time}</p>
                <button class="btn">Bookmark</button>
                </div>
            </div>
                  `;
  });
};
// <button class="bg-gray-400 px-4 py-3 text-white rounded-md cursor-pointer ">bistarito</button>

const displayCetegories = (cetegories) => {
  cetegories.forEach((cet) => {
    cetegoriesContainer.innerHTML += `
         <li id="${cet.id}" class="hover:border-b-4 hover:border-red-600 border-red-600 cursor-pointer"> ${cet.title}</li>
        `;
  });

  cetegoriesContainer.addEventListener("click", (e) => {
    const allLi = document.querySelectorAll("li");
    allLi.forEach((li) => {
      li.classList.remove("border-b-4");
    });
    if (e.target.localName === "li") {
      e.target.classList.add("border-b-4");
      loadNewsData(e.target.id);
    }
  });
};

let bookMark = [];

newsContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "Bookmark") {
    // console.log("btn click");
    const image = e.target.parentNode.parentNode.children[0].src;
    const title = e.target.parentNode.parentNode.children[1].innerText;
    const id = e.target.parentNode.id;
    bookMark.push({
      image: image,
      title: title,
      id: id,
    });
    console.log(bookMark);
  }
});
loadCetegoriesData();
loadNewsData("main");
