import{a as b,S as w,i as n}from"./assets/vendor-CFFvTae-.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&c(l)}).observe(document,{childList:!0,subtree:!0});function r(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function c(e){if(e.ep)return;e.ep=!0;const s=r(e);fetch(e.href,s)}})();async function u(t,o){return(await b.get("https://pixabay.com/api/",{params:{key:"56396197-05fcd5e3b9536b865c8ea6b88",q:t,image_type:"photo",orientation:"horizontal",safesearch:!0,page:o,per_page:15}})).data}const d=document.querySelector(".gallery"),f=document.querySelector(".load-more"),v=new w(".gallery a",{captionsData:"alt",captionDelay:250});function p(t){const o=t.map(r=>`<li class="gallery-item">
        <a class="gallery-link" href="${r.largeImageURL}">
          <img
            class="gallery-image"
            src="${r.webformatURL}"
            alt="${r.tags}"
          />
        </a>
        <ul class="info">
          <li class="info-item">
            <span class="info-label">Likes</span>
            <span class="info-value">${r.likes}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Views</span>
            <span class="info-value">${r.views}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Comments</span>
            <span class="info-value">${r.comments}</span>
          </li>
          <li class="info-item">
            <span class="info-label">Downloads</span>
            <span class="info-value">${r.downloads}</span>
          </li>
        </ul>
      </li>`).join("");d.insertAdjacentHTML("beforeend",o),v.refresh()}function S(){d.innerHTML=""}const m=document.querySelector(".loader");function h(){m.classList.remove("is-hidden")}function y(){m.classList.add("is-hidden")}function g(){f.classList.remove("is-hidden")}function L(){f.classList.add("is-hidden")}const q=document.querySelector(".form"),R=document.querySelector(".load-more");let i="",a=1;q.addEventListener("submit",async t=>{if(t.preventDefault(),i=t.target.elements["search-text"].value.trim(),i!==""){a=1,S(),L(),h();try{const o=await u(i,a);if(o.hits.length===0){n.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}p(o.hits),o.totalHits>a*15?g():n.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})}catch{n.error({message:"Something went wrong!",position:"topRight"})}finally{y()}}});R.addEventListener("click",async()=>{a+=1,h(),L();try{const t=await u(i,a);p(t.hits),$(),t.totalHits>a*15?g():n.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})}catch{n.error({message:"Something went wrong!",position:"topRight"})}finally{y()}});function $(){const t=document.querySelector(".gallery-item");if(t){const o=t.getBoundingClientRect().height;window.scrollBy({top:o*2,behavior:"smooth"})}}
//# sourceMappingURL=index.js.map
