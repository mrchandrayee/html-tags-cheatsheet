const groups = [
  { title:"Structure", tags:[
    ["html","Root element of an HTML document"],["head","Contains metadata and links"],
    ["body","Main visible content"],["title","Page title in browser tab"],
    ["meta","Defines metadata"],["link","Links external resources"],
    ["style","Internal CSS styles"],["script","Adds JavaScript"]
  ]},
  { title:"Text Content", tags:[
    ["h1–h6","Headings from largest to smallest"],["p","Paragraph text"],
    ["br","Line break"],["hr","Horizontal divider"],
    ["pre","Preformatted text"],["blockquote","Quoted section"],
    ["ul","Unordered list"],["ol","Ordered list"],["li","List item"]
  ]},
  { title:"Inline Text", tags:[
    ["a","Hyperlink"],["span","Inline container"],
    ["strong","Important text"],["em","Emphasized text"],
    ["b","Bold text"],["i","Italic text"],
    ["u","Underlined text"],["mark","Highlighted text"],
    ["small","Smaller text"]
  ]},
  { title:"Media", tags:[
    ["img","Displays image"],["audio","Embeds audio"],
    ["video","Embeds video"],["source","Media source file"],
    ["track","Captions/subtitles"],["iframe","Embeds another page"]
  ]},
  { title:"Forms", tags:[
    ["form","Form container"],["input","Input field"],
    ["textarea","Multiline input"],["button","Clickable button"],
    ["select","Dropdown list"],["option","Dropdown option"],
    ["label","Label for input"],["fieldset","Groups form elements"],
    ["legend","Fieldset title"]
  ]},
  { title:"Tables", tags:[
    ["table","Table container"],["tr","Table row"],
    ["td","Table cell"],["th","Header cell"],
    ["thead","Table header group"],["tbody","Table body group"],
    ["tfoot","Table footer"]
  ]},
  { title:"Semantic", tags:[
    ["header","Top section"],["nav","Navigation links"],
    ["section","Page section"],["article","Independent content"],
    ["aside","Sidebar content"],["footer","Bottom section"],
    ["main","Main content area"],["figure","Media container"],
    ["figcaption","Caption for figure"]
  ]}
];

const root=document.getElementById("sections");
const search=document.getElementById("search");
const resultCount=document.getElementById("resultCount");
const empty=document.getElementById("empty");
const toast=document.getElementById("toast");
let toastTimer;

function escapeHTML(value){
  return value.replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function render(query=""){
  const q=query.trim().toLowerCase();
  let visibleTags=0,visibleGroups=0;
  root.innerHTML=groups.map((group,index)=>{
    const matches=group.tags.filter(([tag,desc])=>
      !q || tag.toLowerCase().includes(q) || desc.toLowerCase().includes(q) || group.title.toLowerCase().includes(q)
    );
    if(!matches.length)return "";
    visibleGroups++;visibleTags+=matches.length;
    return `<section class="category" data-category="${index}">
      <h2>${group.title}</h2>
      <div class="cards">${matches.map(([tag,desc])=>`
        <button type="button" class="tag-card" data-tag="${escapeHTML(tag)}" aria-label="Copy ${escapeHTML(tag)} tag">
          <span class="tag-name">&lt;${escapeHTML(tag)}&gt;</span>
          <span class="description">${escapeHTML(desc)}</span>
        </button>`).join("")}</div>
    </section>`;
  }).join("");
  resultCount.textContent=`${visibleGroups} categories · ${visibleTags} tags`;
  empty.hidden=visibleTags!==0;
}

function notify(message){
  toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1700);
}

root.addEventListener("click",async event=>{
  const card=event.target.closest(".tag-card");
  if(!card)return;
  root.querySelectorAll(".tag-card.selected").forEach(item=>item.classList.remove("selected"));
  card.classList.add("selected");
  const tag=card.dataset.tag;
  const snippet=tag==="h1–h6"?"<h1>Heading</h1>":`<${tag}></${tag}>`;
  try{
    await navigator.clipboard.writeText(snippet);
    notify(`${snippet} copied`);
  }catch{
    notify(`${snippet} selected`);
  }
});
search.addEventListener("input",()=>render(search.value));
document.getElementById("clearSearch").addEventListener("click",()=>{
  search.value="";render();search.focus();
});
document.addEventListener("keydown",event=>{
  if(event.key==="/" && document.activeElement!==search){
    event.preventDefault();search.focus();
  }
  if(event.key==="Escape" && document.activeElement===search){
    search.value="";render();search.blur();
  }
});
render();
