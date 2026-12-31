/* =====================================================================
   TOPIC 16 · SEARCH, FILTERING & SORTING
   5 sections (one-line definition, example, diagram each), a quiz
   mission, badge and glossary entries. Loaded after content-onboard.js
   (re-applies the study order). Guards keep it runnable in CI.
   ===================================================================== */

NOTES.search={icon:"🔎",title:"Search, filtering & sorting",intro:"How people find things in large sets of content: typing a query, narrowing results with filters, and ordering them with sorting. These patterns decide whether users find the product they want or leave.",sections:[
 {id:"sf-search",t:"The search box: input, autocomplete and typo tolerance",
  def:"<b>Search</b> lets users type what they want instead of navigating to it. The search box is where it starts.",
  o:"<p>Many users go straight to search, especially on large sites and apps. A good search box is <b>easy to find</b>, <b>forgiving</b> of how people type, and <b>helps them form the query</b> with suggestions.</p>",
  k:["Make it visible: an open text field (not just a 🔍 icon) on content-heavy sites, at the top where people expect it","A wide enough field for typical queries (about 27+ characters); keep the query visible after searching","<b>Autocomplete</b> finishes what users are typing; <b>autosuggest</b> offers related queries, categories or products","Highlight the part users haven't typed yet, so suggestions are easy to scan","<b>Typo tolerance</b> and <b>synonyms</b>: 'shose' → shoes, 'mobile' = 'phone', 'tv' = 'television'; support local spellings and transliteration (e.g. 'chappal')","Show recent and popular searches when the field is empty","<b>Scoped search</b>: say what's being searched ('Search orders'), and let users widen the scope","On mobile, use the search keyboard type and a large clear (×) button"],
  ex:"An electronics store's search returns nothing for 'iphone 15 cover' because products are listed as 'case'. Adding synonyms (cover = case) and autosuggest ('iPhone 15 cases') turns a dead end into a sale.",
  m:["A search icon that hides the field behind an extra tap on a content-heavy site","Exact-match only: one typo returns nothing","Clearing the query after search, so users can't refine it"],
  tip:"Ask the team for the search logs. The top 50 queries and the top zero-result queries tell you more about users' vocabulary than any workshop.",go:["searchq"]},
 {id:"sf-results",t:"Search results and the zero-results page",
  def:"The <b>search results page</b> shows what matched, in a useful order. The <b>zero-results page</b> is what users see when nothing matched, and it should never be a dead end.",
  o:"<p>Users judge results in seconds. They need to see <b>how many</b> results there are, <b>why</b> each matched (highlighted terms) and enough information to choose without opening every item. When nothing matches, help them recover.</p>",
  k:["Show the query and the number of results ('48 results for “running shoes”')","Highlight matched words in titles and snippets","Put the most relevant results first; relevance beats 'newest' as the default for most searches","Show the key decision information in each result: image, price, rating, availability, date","Group results by type when content is mixed (products, help articles, orders)","<b>Zero-results page</b>: say it clearly, suggest spelling fixes ('Did you mean…?'), show related or popular items and categories, offer to broaden filters, and give a way to contact support","Partial matches: if 'red nike running shoes size 11' finds nothing, relax the query and say so ('Showing results for nike running shoes')"],
  ex:"A pharmacy app showed 'No results' for 'paracetmol'. Adding 'Did you mean paracetamol?' and showing matching medicines automatically cut zero-result searches by more than half.",
  m:["'No results found' with nothing else","Results with no way to tell them apart (same title, no snippet or image)","Sorting search results by date by default"],
  tip:"Test with real queries from the logs, including misspellings and vague terms. Searching for the exact product name is never how real users behave.",go:["searchq"]},
 {id:"sf-filter",t:"Filtering and faceted search",
  def:"<b>Filters</b> narrow a set of results by attributes (price, brand, size). <b>Faceted search</b> shows several filter groups at once, each with the number of matching items.",
  o:"<p>Filters let users narrow a large set without knowing the right words. Good filtering is <b>relevant to the content</b>, shows <b>counts</b>, makes applied filters <b>obvious and easy to remove</b>, and never leads to a surprise empty page.</p>",
  k:["Offer filters that match how users decide (for clothes: size, price, colour, brand; for hotels: price, location, rating, free cancellation)","Show counts next to each option ('Nike (24)') and disable or hide options with zero results","Show applied filters as removable <b>chips</b> above the results, plus 'Clear all'","Within one facet, options combine with OR (Nike or Adidas); across facets with AND (Nike and under ₹3,000)","Desktop: filters in a left sidebar, applied instantly; mobile: a full-screen filter sheet with 'Show 24 results' so users know the outcome","Keep filters when users go back from a product page","Use the right control: checkboxes for multiple options, a range slider plus inputs for price, radio buttons for a single choice"],
  ex:"A fashion site's mobile filters applied each tap instantly, reloading the page and scrolling to the top every time. Switching to a filter sheet with a 'Show 42 results' button made filtering faster and reduced drop-off.",
  m:["Filters that lead to 'No results' with no warning","Applied filters hidden inside a collapsed panel","Losing filters when users press back"],
  tip:"Card sorting and interviews show which attributes users decide by. Filter usage analytics show which filters are actually used, so you can promote or remove them.",go:["searchq"]},
 {id:"sf-sort",t:"Sorting: choosing the order of results",
  def:"<b>Sorting</b> changes the order of results (cheapest first, highest rated, newest) without removing any. Filtering removes items; sorting only reorders them.",
  o:"<p>The default sort decides what most users see, because many never change it. Choose a default that fits the main task, label sort options clearly, and always show which sort is active.</p>",
  k:["Sorting reorders; filtering removes. Don't mix them in one control","Pick a sensible default: relevance for search, 'Recommended' or popularity for browsing, newest for news and messages, date due for tasks","Label clearly and unambiguously: 'Price: low to high', not just 'Price'","Show the current sort, and keep it when users come back","Be honest about 'Recommended': if it includes paid placement, say so ('Sponsored')","In tables: sortable column headers with a clear arrow indicator and aria-sort for screen readers","Watch out for sorts that hide good options: sorting by rating with 1 review at 5★ above 2,000 reviews at 4.7★ (use a weighted rating)"],
  ex:"A hotel app sorts by 'Rating' by default, so a guest house with one 5★ review appears above well-reviewed hotels. Switching to a weighted rating (stars plus number of reviews) produces a more trustworthy order.",
  m:["Ambiguous labels ('Sort: Date')","No indication of the current sort","Calling paid placement 'Recommended' without disclosure"],
  tip:"In tests, notice whether users change the sort at all. If almost nobody does, your default sort effectively is the experience, so test it carefully.",go:["searchq"]},
 {id:"sf-test",t:"Testing and measuring search",
  def:"<b>Search analytics</b> show what people search for and whether they find it; <b>findability testing</b> shows why they succeed or fail.",
  o:"<p>Search is one of the richest sources of user data: every query is a user telling you in their own words what they want. Combine <b>search log analysis</b> with <b>task-based testing</b>.</p>",
  k:["<b>Top queries</b>: what people want most; check that each returns great results","<b>Zero-result rate</b>: share of searches with no results; fix with synonyms, spelling tolerance or new content","<b>Search exit rate</b>: users who leave right after searching (bad results)","<b>Refinement rate</b>: users who rephrase repeatedly (the results didn't match their intent)","Click-through on results and position of the clicked result (did they have to scroll?)","Vocabulary mismatch: users search 'bill' but the product says 'invoice'; use their words in labels and navigation too","Testing: give realistic goals ('Find a gift under ₹1,000 for a 10-year-old'), not exact product names; compare search vs navigation success","Tree testing checks navigation labels without search; run both to see which path users rely on"],
  ex:"Search logs for a banking app show 'block card' is the 3rd most common query, with a 40% exit rate: the feature exists but is called 'Card controls'. Renaming it and adding 'block' as a synonym fixes both search and navigation.",
  m:["Never looking at search logs","Testing search with exact product names","Measuring only the number of searches (more searches can mean navigation is failing)"],
  tip:"Review the top 20 zero-result queries every month with the content and product teams. It's one of the cheapest, highest-impact UX improvements there is.",go:["searchq"]}
]};
applyCurriculum();

/* ---------------- QUIZ ---------------- */
QUIZZES.searchq={title:"Search & Filter Lab",icon:"🔎",blurb:"Search boxes, autocomplete, zero-results pages, faceted filters, sorting and search analytics.",
 qs:[
  {q:"A content-heavy shopping site shows only a small 🔍 icon in the header; tapping it opens the search field. What's the recommendation?",opts:["Show an open, visible search field, because search is a primary way people find products here","Keep the icon, it's cleaner","Move search to the footer","Remove search and rely on navigation"],a:0,x:"On content-heavy sites, a visible search field gets used more than a hidden one."},
  {q:"Users search 'iphone 15 cover' but products are called 'case', so nothing is found. Best fix?",opts:["Add synonyms (cover = case) and use autosuggest to guide queries","Tell users to use the right word","Rename every product","Add a help article about search"],a:0,x:"Search should understand users' vocabulary, not the other way round."},
  {q:"What's the difference between autocomplete and autosuggest?",opts:["Autocomplete finishes what the user is typing; autosuggest offers related queries, categories or items","They are identical","Autosuggest only works offline","Autocomplete sorts results"],a:0,x:"Both reduce typing and guide users toward queries that return good results."},
  {q:"Which zero-results page is best?",opts:["'No results for “paracetmol”. Did you mean paracetamol?' plus related items, popular categories and a support link","'No results found'","A blank page","Redirect to the home page without explanation"],a:0,x:"Zero-results pages should help users recover, never be a dead end."},
  {q:"What should the default order of search results usually be?",opts:["Relevance to the query","Alphabetical","Newest first","Random"],a:0,x:"Relevance best answers what the user asked for. Newest first suits news and messages, not most searches."},
  {q:"A user selects 'Nike' and 'Adidas' under Brand, and 'Under ₹3,000' under Price. How should the filters combine?",opts:["(Nike OR Adidas) AND under ₹3,000","Nike AND Adidas AND under ₹3,000","Nike OR Adidas OR under ₹3,000","Only the last filter applies"],a:0,x:"Options within a facet combine with OR; different facets combine with AND."},
  {q:"Why show counts next to filter options, e.g. 'Size 9 (12)'?",opts:["Users can see the effect before selecting and avoid choices that lead to zero results","It looks more technical","Counts make the page load faster","Search engines require it"],a:0,x:"Counts set expectations and prevent dead-end filter combinations."},
  {q:"On mobile, every filter tap reloads the page and jumps to the top. What's a better pattern?",opts:["A full-screen filter sheet where users choose several filters, then tap 'Show 42 results'","Remove filters on mobile","Apply filters only after a 5-second delay","Show filters in a tooltip"],a:0,x:"Batch-applying with a clear result count is calmer and faster on mobile."},
  {q:"Where should applied filters be visible?",opts:["As removable chips above the results, with 'Clear all'","Only inside the collapsed filter panel","Nowhere, users remember them","In the page footer"],a:0,x:"Users must always see what's narrowing their results, and be able to undo it in one tap."},
  {q:"A hotel app sorts by rating, so a place with one 5★ review ranks above hotels with thousands of 4.7★ reviews. Best fix?",opts:["Use a weighted rating that accounts for the number of reviews","Remove ratings","Sort alphabetically","Hide hotels with many reviews"],a:0,x:"Raw averages from tiny samples mislead. Weight by review count, or show both."},
  {q:"What's the key difference between sorting and filtering?",opts:["Sorting changes the order of results; filtering removes results that don't match","They are the same thing","Filtering only works on mobile","Sorting removes items"],a:0,x:"Keep them as separate, clearly labelled controls."},
  {q:"Search logs show 'block card' is a top query with a 40% exit rate. The feature exists under 'Card controls'. What does this tell you?",opts:["There's a vocabulary mismatch: use users' words in labels and add synonyms to search","Users are wrong","Remove search","Nothing, exit rates don't matter"],a:0,x:"Search logs reveal users' language. Fix labels, navigation and synonyms together."}
 ]};

/* ---------------- MISSION / BADGE / EXAM ---------------- */
(function(){
  MISSIONS.splice(MISSIONS.findIndex(m=>m.id==="onboardq")+1,0,
   {id:"searchq",kind:"quiz",mod:"searchq",ch:MISSIONS.find(m=>m.id==="onboardq").ch,skill:"ui",mins:6,learn:["Search boxes, autocomplete and typo tolerance","Zero-results pages, faceted filters and chips","Sorting defaults and search analytics"]});
  BADGES.splice(BADGES.findIndex(b=>b.id==="onboard")+1,0,{id:"search",e:"🔎",n:"Findability Pro",d:"80%+ in the Search & Filter Lab"});
  TIPS.push("Never end a search on 'No results'. Suggest spellings, related items and a way forward.","Filters remove items; sorting reorders them. Keep them as separate controls.");
  EXAM_RECIPE.push(["quiz","searchq",1]);
  EXAM_N=EXAM_RECIPE.reduce((a,r)=>a+r[2],0);
  MISSIONS.find(m=>m.id==="exam").learn[0]=`${EXAM_N} mixed questions across every chapter`;
})();

/* ---------------- GLOSSARY ---------------- */
if(typeof GLOSSARY!=="undefined"){
 const have=new Set(GLOSSARY.map(g=>g.t.toLowerCase()));
 [{t:"Autocomplete",c:"UI",d:"Completing the query as the user types it.",s:"sf-search"},
  {t:"Autosuggest",c:"UI",al:["search suggestions"],d:"Offering related queries, categories or items while the user types.",s:"sf-search"},
  {t:"Typo tolerance",c:"UI",al:["fuzzy search","fuzzy matching"],d:"Search that still finds results when the query is misspelled.",s:"sf-search"},
  {t:"Scoped search",c:"UI",al:["search scope"],d:"Search limited to one area (e.g. orders), clearly labelled and easy to widen.",s:"sf-search"},
  {t:"Search results page",f:"SERP",c:"UI",al:["SERP","results page"],d:"The page listing what matched a query, in a useful order.",s:"sf-results"},
  {t:"Zero-results page",c:"UI",al:["no results page","null results"],d:"What users see when a search finds nothing. It should help them recover.",s:"sf-results"},
  {t:"Did you mean",c:"UI",al:["spelling suggestion"],d:"A suggested correction for a misspelled query.",s:"sf-results"},
  {t:"Relevance",c:"UI",al:["relevance ranking"],d:"How well a result matches the query; the usual default order for search.",s:"sf-results"},
  {t:"Filter",c:"UI",al:["filters","filtering"],d:"A control that narrows results by an attribute such as price or size.",s:"sf-filter"},
  {t:"Faceted search",c:"UI",al:["facets","facet","faceted navigation"],d:"Several groups of filters shown together, each option with a count of matching items.",s:"sf-filter"},
  {t:"Filter chip",c:"UI",al:["filter chips","chips"],d:"A small removable label showing an applied filter.",s:"sf-filter"},
  {t:"Sorting",c:"UI",al:["sort","sort order"],d:"Changing the order of results without removing any.",s:"sf-sort"},
  {t:"Weighted rating",c:"Metrics",al:["Bayesian average"],d:"A rating adjusted for the number of reviews, so tiny samples don't dominate.",s:"sf-sort"},
  {t:"Search log analysis",c:"Research",al:["search logs","search analytics"],d:"Studying what users search for and what happens next.",s:"sf-test"},
  {t:"Zero-result rate",c:"Metrics",d:"The share of searches that return nothing.",s:"sf-test"},
  {t:"Search exit rate",c:"Metrics",d:"The share of users who leave right after searching.",s:"sf-test"},
  {t:"Findability",c:"Research",d:"How easily users can locate content, by search or navigation.",s:"sf-test"}
 ].forEach(g=>{ if(!have.has(g.t.toLowerCase())) GLOSSARY.push(g); });
 if(typeof _gRe!=="undefined") _gRe=null;
}

/* ---------------- DIAGRAMS ---------------- */
if(typeof DIAGRAMS!=="undefined"){
 const PROD=[["Nike Revolution 7","Nike",2799,4.4,1830,"🏃"],["Adidas Duramo SL","Adidas",3199,4.3,920,"👟"],["Puma Velocity","Puma",4499,4.6,310,"👟"],["Nike Air Max SC","Nike",6295,4.5,640,"👟"],
             ["Asics Gel-Contend","Asics",3499,4.5,1210,"🏃"],["Adidas Galaxy 6","Adidas",2399,4.1,2600,"👟"],["Campus Hurricane","Campus",1299,3.9,5400,"👟"],["Puma Softride","Puma",2999,5.0,1,"🏃"]];
 /* 1. Live autocomplete with typo tolerance */
 (()=>{const TERMS=["running shoes","running shoes for women","shoe rack","shorts","shoe cleaner","sports socks","smart watch","school bag","slippers","sandals","sneakers","iphone 15 case","iphone charger","chappal"];
  const SYN={shose:"shoes",shoos:"shoes",sneeker:"sneakers",cover:"case",chapal:"chappal",runing:"running"};
  DIAGRAMS["sf-search"]={t:"Autocomplete and typo tolerance: try typing",hint:"Type in the box · switch typo tolerance on and off",tilt:false,
   h:()=>`<div class="srch glass-flat"><div class="sr-box"><span>🔍</span><input class="sr-in" value="shose" aria-label="Search the store" autocomplete="off"><button class="sr-x" aria-label="Clear">×</button></div><ul class="sr-sug"></ul></div>`,
   c:()=>gb("on","✅ Typo tolerance + synonyms",true,"data-t")+gb("off","❌ Exact match only",false,"data-t")+`<span class="sm" style="margin-left:6px">Try:</span>`+["sho","shose","iphone 15 cover","chapal",""].map(q=>`<button class="gbtn" data-q="${q}">${q||"(empty)"}</button>`).join(""),
   init(api){ let tol=true; const inp=api.q(".sr-in"), ul=api.q(".sr-sug");
     const draw=()=>{ const raw=inp.value.toLowerCase().trim(); let q=raw, fixed="";
       if(tol){ q=raw.split(/\s+/).map(w=>SYN[w]||w).join(" "); if(q!==raw) fixed=q; }
       if(!raw){ ul.innerHTML=`<li class="sr-h">Recent searches</li><li>🕘 running shoes</li><li>🕘 iphone charger</li><li class="sr-h">Popular</li><li>🔥 sneakers</li>`; api.info("Empty search box","Show recent and popular searches, so users can tap instead of type (recognition over recall)."); return; }
       const words=q.split(/\s+/); const hits=TERMS.filter(t=>words.every(w=>t.includes(w)));
       const em=t=>{ const i=t.indexOf(words[0]); return i<0?t:`${t.slice(0,i)}<span class="typed">${t.slice(i,i+words[0].length)}</span><b>${t.slice(i+words[0].length)}</b>`; };
       ul.innerHTML=(fixed?`<li class="sr-h">Showing results for “${fixed}”</li>`:"")+(hits.length?hits.slice(0,6).map(t=>`<li>🔍 ${em(t)}</li>`).join(""):`<li class="sr-none">No suggestions</li>`);
       api.info(hits.length?`${hits.length} suggestion${hits.length>1?"s":""} for “${raw}”`:`Nothing for “${raw}”`,
         hits.length?(fixed?`Typo tolerance and synonyms turned “${raw}” into “${fixed}”. `:"")+"The part users haven't typed is shown in bold, which makes suggestions faster to scan.":tol?"Even with tolerance nothing matched: show popular items and categories instead of an empty list.":"Exact matching fails on typos and different words. Switch typo tolerance back on."); };
     inp.addEventListener("input",draw); api.q(".sr-x").addEventListener("click",()=>{inp.value="";inp.focus();draw();});
     api.qa("[data-q]").forEach(b=>b.addEventListener("click",()=>{inp.value=b.dataset.q;draw();}));
     dgSeg(api,"t",v=>{tol=v==="on";draw();}); draw(); }};})();

 /* 2. Zero-results page: dead end vs helpful */
 DIAGRAMS["sf-results"]={t:"The zero-results page: dead end or way forward?",hint:"Switch between the two versions",tilt:false,
  h:()=>`<div class="zr glass-flat"><div class="zr-q">🔍 paracetmol</div><div class="zr-b"></div></div>`,
  c:()=>gb("dead","❌ Dead end",true,"data-z")+gb("help","✅ Helpful",false,"data-z"),
  init(api){ const b=api.q(".zr-b");
   const Z={dead:[`<div class="zr-dead">No results found.</div>`,"❌ Dead end","Users don't know whether they misspelled it, the item isn't stocked, or search is broken. Many leave."],
            help:[`<div class="zr-help"><p>No exact results for <b>“paracetmol”</b>.</p><p class="zr-dym">Did you mean <u>paracetamol</u>? Showing results for paracetamol:</p><div class="zr-items"><span>💊 Paracetamol 500 mg · ₹32</span><span>💊 Paracetamol 650 mg · ₹41</span><span>🧴 Paracetamol syrup · ₹58</span></div><p class="zr-more">Browse <u>Pain relief</u> · <u>Fever</u> · Can't find it? <u>Ask a pharmacist</u></p></div>`,"✅ Helpful","Corrects the spelling, shows results straight away, offers related categories and a human fallback. A zero-results page should never end the journey."]};
   dgSeg(api,"z",k=>{ const [h,t,d]=Z[k]; b.innerHTML=h; api.info(t,d); }); const [h,t,d]=Z.dead; b.innerHTML=h; api.info(t,d); }};

 /* 3. Faceted filters that actually filter */
 DIAGRAMS["sf-filter"]={t:"Faceted filters: counts, chips and clear all",hint:"Tick filters · remove chips · watch the counts",tilt:false,
  h:()=>`<div class="fac glass-flat"><aside class="fac-side"></aside><div class="fac-main"><div class="fac-chips"></div><div class="fac-n"></div><div class="fac-list"></div></div></div>`,
  init(api){ const sel={brand:new Set(),price:new Set(),rate:new Set()};
   const PR={u2:["Under ₹2,000",p=>p<2000],"2to4":["₹2,000 – ₹4,000",p=>p>=2000&&p<=4000],o4:["Over ₹4,000",p=>p>4000]};
   const RT={r4:["4★ & up",r=>r>=4],r45:["4.5★ & up",r=>r>=4.5]};
   const ok=(p,skip)=>(skip==="brand"||!sel.brand.size||sel.brand.has(p[1]))&&(skip==="price"||!sel.price.size||[...sel.price].some(k=>PR[k][1](p[2])))&&(skip==="rate"||!sel.rate.size||[...sel.rate].some(k=>RT[k][1](p[3])));
   const draw=()=>{ const brands=[...new Set(PROD.map(p=>p[1]))];
     const opt=(f,k,l,test)=>{ const n=PROD.filter(p=>ok(p,f)&&test(p)).length, on=sel[f].has(k); return `<label class="${n||on?"":"off"}"><input type="checkbox" data-f="${f}" data-v="${k}" ${on?"checked":""} ${n||on?"":"disabled"}> ${l} <small>(${n})</small></label>`; };
     api.q(".fac-side").innerHTML=`<b>Brand</b>${brands.map(b=>opt("brand",b,b,p=>p[1]===b)).join("")}<b>Price</b>${Object.entries(PR).map(([k,v])=>opt("price",k,v[0],p=>v[1](p[2]))).join("")}<b>Rating</b>${Object.entries(RT).map(([k,v])=>opt("rate",k,v[0],p=>v[1](p[3]))).join("")}`;
     const chips=[...sel.brand].map(v=>["brand",v,v]).concat([...sel.price].map(v=>["price",v,PR[v][0]]),[...sel.rate].map(v=>["rate",v,RT[v][0]]));
     api.q(".fac-chips").innerHTML=chips.map(c=>`<button class="chipx" data-f="${c[0]}" data-v="${c[1]}">${c[2]} ✕</button>`).join("")+(chips.length?`<button class="chipclr">Clear all</button>`:"");
     const res=PROD.filter(p=>ok(p)); api.q(".fac-n").textContent=`${res.length} of ${PROD.length} running shoes`;
     api.q(".fac-list").innerHTML=res.map(p=>`<div class="fac-it"><span>${p[5]}</span><b>${p[0]}</b><small>₹${p[2].toLocaleString("en-IN")} · ${p[3]}★</small></div>`).join("");
     api.qa(".fac-side input").forEach(i=>i.addEventListener("change",()=>{ sel[i.dataset.f][i.checked?"add":"delete"](i.dataset.v); draw(); }));
     api.qa(".chipx").forEach(c=>c.addEventListener("click",()=>{ sel[c.dataset.f].delete(c.dataset.v); draw(); }));
     const cl=api.q(".chipclr"); if(cl) cl.addEventListener("click",()=>{ Object.values(sel).forEach(s=>s.clear()); draw(); });
     api.info(chips.length?`${res.length} results · ${chips.length} filter${chips.length>1?"s":""} applied`:"No filters applied",chips.length?"Within a group, options combine with OR; across groups, with AND. Counts update so options that would give zero results are disabled, and every applied filter is a removable chip.":"Tick a brand, price and rating. Notice the counts next to each option, and how options that would lead to zero results are greyed out."); };
   draw(); }};

 /* 4. Sorting the same list */
 DIAGRAMS["sf-sort"]={t:"Sorting: same results, different order",hint:"Pick a sort order",tilt:false,
  h:()=>`<div class="srt glass-flat"><div class="srt-list"></div></div>`,
  c:()=>gb("rec","Recommended",true,"data-s")+gb("plh","Price: low to high",false,"data-s")+gb("raw","Rating (raw average)",false,"data-s")+gb("wr","Rating (weighted)",false,"data-s"),
  init(api){ const wr=p=>(p[3]*p[4]+4.2*50)/(p[4]+50);
   const S={rec:[(a,b)=>b[4]*b[3]-a[4]*a[3],"Recommended","A blend of popularity and rating. Fine as a default for browsing, but if it includes paid placement, label those items 'Sponsored'."],
            plh:[(a,b)=>a[2]-b[2],"Price: low to high","Clear, unambiguous label. Users comparing on budget use this most."],
            raw:[(a,b)=>b[3]-a[3],"Rating (raw average)","⚠️ Puma Softride jumps to the top with one 5★ review, above shoes with thousands of reviews. Raw averages from tiny samples mislead."],
            wr:[(a,b)=>wr(b)-wr(a),"Rating (weighted)","✅ The weighted rating pulls tiny samples towards the overall average, so well-reviewed products rank first. Showing the review count also helps."]};
   const draw=k=>{ const [fn,n,d]=S[k]; const list=[...PROD].sort(fn);
     api.q(".srt-list").innerHTML=list.map((p,i)=>`<div class="srt-it"><em>${i+1}</em><span>${p[5]}</span><b>${p[0]}</b><small>₹${p[2].toLocaleString("en-IN")} · ${p[3]}★ (${p[4].toLocaleString("en-IN")} review${p[4]===1?"":"s"})${k==="wr"?` · weighted ${wr(p).toFixed(2)}`:""}</small></div>`).join("");
     api.info(`Sorted by: ${n}`,d+"<br><span class='sm'>Sorting never removes items, it only changes the order. Always show which sort is active.</span>"); };
   dgSeg(api,"s",draw); draw("rec"); }};

 /* 5. Search analytics: top queries */
 (()=>{const Q=[["running shoes",4210,2,9,"✅ Healthy: low zero-result and exit rates. Keep the results great."],["block card",1890,0,41,"❌ The feature is called 'Card controls'. Users can't recognise it in the results. Rename it and add 'block' as a synonym."],["paracetmol",960,100,62,"❌ A misspelling with 100% zero results. Add typo tolerance or a 'Did you mean' suggestion."],["invoice",880,0,12,"✅ Fine in search. But navigation says 'Bills', so users may be searching because they couldn't find it. Check the labels."],["cover",640,87,48,"❌ Products are called 'case'. Add a synonym (cover = case)."],["refund status",590,0,35,"⚠️ Results show help articles, but users want their own refund. Show order-specific results first."]];
  DIAGRAMS["sf-test"]={t:"Reading search logs: what users ask for, and what fails",hint:"Click a query to diagnose it",tilt:false,
   h:()=>`<div class="slog glass-flat"><div class="slog-h"><span>Query</span><span>Searches/month</span><span>Zero results</span><span>Exit rate</span></div>${Q.map((q,i)=>`<button class="slog-r" data-k="${i}"><span>“${q[0]}”</span><span>${q[1].toLocaleString("en-IN")}</span><span class="${q[2]>50?"bad":""}">${q[2]}%</span><span class="${q[3]>30?"bad":q[3]>20?"mid":""}">${q[3]}%</span></button>`).join("")}</div>`,
   i0:"<b class='h'>Every query is a user telling you what they want</b>High zero-result or exit rates point to vocabulary mismatches, missing content or poor results. Click a row.",
   init(api){ dgPick(api,Q,(k,q)=>[`“${q[0]}” · ${q[1].toLocaleString("en-IN")} searches · ${q[2]}% zero results · ${q[3]}% exit`,q[4]]); }};})();
}
