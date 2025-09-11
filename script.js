const cetegoriesContainer = document.getElementById("cetegories-container");
let newsContainer = document.getElementById("news-container");
const bookmarkContainer = document.getElementById("bookmarkContainer");
const bookmarkCounet = document.getElementById("bookmarkCount");
const modalContainer = document.getElementById("modalContainer");
const newsDetailsModal = document.getElementById("news-details-modal");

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
  showLoading();
  fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
    .then((res) => res.json())
    .then((news) => displayNews(news.articles))
    .catch((err) => {
      showError();
    });
};

const displayNews = (bbcnews) => {
  if (bbcnews.length === 0) {
    showEmptyMessage();
    return;
  }
  newsContainer.innerHTML = "";
  bbcnews.forEach((news) => {
    newsContainer.innerHTML += `
            <div id="${
              news.id
            }"class="space-y-2 p-3 border-2 border-gray-300 rounded-md">
                <img class="mx-auto" src="${news.image.srcset[8].url}" alt="">
                <div ">
                    <h1 class="text-2xl font-bold ">${news.title.slice(
                      0,
                      30
                    )}....</h1>
                    <h4 class="">${(news.description
                      ? news.description
                      : ""
                    ).slice(1, 100)}....</h4>
                    <p class="mt-1 font-bold"> ${news.time}</p>
                    <div class=" flex justify-between">
                      <button class="btn">Bookmark</button>
                      <button class="btn">View Details</button>
                    </div>

                </div>
            </div>
                  `;
  });
};

const displayCetegories = (cetegories) => {
  cetegories.forEach((cet) => {
    cetegoriesContainer.innerHTML += `
         <li id="${cet.id}"  class='hover:border-b-4 hover:trans hover:border-red-600 border-red-600 cursor-pointer'> ${cet.title}</li>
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
      showLoading();
    }
  });
};

let bookMark = [];

newsContainer.addEventListener("click", (e) => {
  if (e.target.innerText === "Bookmark") {
    handleBookmarks(e);
  }
  if (e.target.innerText === "View Details") {
    handleViewDetails(e);
  }
});

const handleBookmarks = (e) => {
  const image = e.target.parentNode.parentNode.parentNode.children[0].src;
  const title =
    e.target.parentNode.parentNode.parentNode.children[1].children[0].innerText;
  const id = e.target.parentNode.parentNode.parentNode.id;
  bookMark.push({
    image: image,
    title: title,
    id: id,
  });
  showBookMards(bookMark);
  bookmarkCounet.innerText = bookMark.length;
};

const handleViewDetails = (e) => {
  const id = e.target.parentNode.parentNode.parentNode.id;
  console.log(e.target.parentNode.parentNode.parentNode.id);
  fetch(`https://news-api-fs.vercel.app/api/news/${id}`)
    .then((res) => res.json())
    .then((data) => {
      showDetails(data.article);
      // console.log(data.article);
    })
    .catch((err) => {
      console.log(err);
    });
};
const showDetails = (article) => {
  newsDetailsModal.showModal();
  modalContainer.innerHTML = `
  <h1> ${article.title}</h1>
  <img src="${article.images[3].url}" alt="">
  <p>${article.content.join("")}</p>
  `;
  console.log(article);
};

const showBookMards = (bookmarks) => {
  bookmarkContainer.innerHTML = "";
  bookmarks.forEach((bookmark) => {
    bookmarkContainer.innerHTML += `
    <div class="space-y-3 mb-3 grid grid-cols-3 gap-3 items-center">
      <div class="col-span-2 border border-gray-400 p-3">
        <img width="100" src="${bookmark.image}"/>
        <h1 class="mt-3">${bookmark.title}</h1>
      </div>
      <button onclick="handleDeleteBookmark('${bookmark.id}')" class="btn col-span-1"> Delete</button>
    </div>
    `;
  });
  bookmarkCounet.innerText = bookMark.length;
};

const handleDeleteBookmark = (bookmarkId) => {
  const filteredBookmarks = bookMark.filter(
    (bookmark) => bookmark.id !== bookmarkId
  );
  bookMark = filteredBookmarks;
  showBookMards(bookMark);
};

const showLoading = () => {
  newsContainer.innerHTML = `
  <span class="loading loading-dots loading-xl"></span>
  `;
};

const showError = () => {
  newsContainer.innerHTML = `
  <div class="bg-red-500 p-3 ">Something went worng</div>
  `;
};

const showEmptyMessage = () => {
  newsContainer.innerHTML = `
  <div class="bg-red-500"> No news found for this category </div>
  `;
};

loadCetegoriesData();
loadNewsData("main");
