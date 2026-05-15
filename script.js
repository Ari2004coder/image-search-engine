const searchForm=document.getElementById("search-form");
const searchBox=document.querySelector(".search-box");
const searchResult=document.querySelector("#searchresult");
const showMorebtn=document.getElementById("show-more");
let keyWord="";


let pages=1;
const acceskey = config.ACCESS_KEY;

async function searchimage() {
    keyWord=searchBox.value.trim();
    if(keyWord.length==0){
        alert("please write an valid word!!")
    }else{
    try{
    let url=`https://api.unsplash.com/search/photos?page=${pages}&query=${keyWord}&client_id=${acceskey}&per_page=12`;
    console.log(url)
    const response=await fetch(url);
    console.log(response)
    const data=await response .json();
    if(pages===1){
        searchResult.innerHTML='';
    }
    const results=data.results;
    results.map((result) =>{
        const image=document.createElement("img");
        image.src=result.urls.small;
        const imagelink=document.createElement("a")
        imagelink.href=result.links.html;
        imagelink.target="_blank";
        imagelink.appendChild(image);
        searchResult.appendChild(imagelink)
    })
    showMorebtn.style.display="block";}
    catch(error){
        searchResult.innerHTML='<p>no image available</p>'
    }}
    
    
}
searchForm.addEventListener("submit",(e)=>{
    e.preventDefault();
   pages=1;
    searchimage();
})
showMorebtn.addEventListener('click',()=>{
    pages++;
    searchimage();
})

const body=document.querySelector('body');
