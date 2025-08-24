const accessKey = `jnls4PWEhxzwclMJKmhhTn5tPJW0JM9334wks6q2CVcH3oYPuyNPwpuN`;
const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");

let keyword = "";
let page = 1;


async function searchImages(){
    keyword = searchBox.value;
   const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(keyword)}&per_page=15&page=${page}`;
      const response = await fetch(url, {
        headers: {
            Authorization: accessKey   // 👈 API key header me deni hai
        }
    });

    if(page === 1){
        searchResult.innerHTML = " ";
    }
   
    const data = await response.json();
     console.log(data);
    const results = data.photos;
    results.forEach(photos =>{
        const image = document.createElement("img");
        image.src = photos.src.large2x;
        image.loading = "lazy";

        const imageLink = document.createElement("a");
        imageLink.href = photos.url;
        imageLink.target = "_blank";

        imageLink.appendChild(image);
        searchResult.appendChild(imageLink);
    });
    
    showMoreBtn.style.display = "block";

} 
searchForm.addEventListener("submit", function(e){
    e.preventDefault();
    page = 1;
    searchImages();
});

showMoreBtn.addEventListener("click",function(){
    page++;
     searchImages();
})