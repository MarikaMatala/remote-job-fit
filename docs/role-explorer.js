/* Remote Job Fit role explorer.
 * All role descriptions are generic search vocabulary. No job-site pages are scraped.
 */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const roles = [
    {category:"software",fi:"Junior-ohjelmistokehittäjä",en:"Junior Software Developer",skills:["javascript","typescript","python","git","testing","rest api"],aliases:["ohjelmistokehittäjä","software developer","junior developer"]},
    {category:"software",fi:"Frontend-kehittäjä",en:"Frontend Developer",skills:["html","css","javascript","typescript","react","accessibility","ui/ux"],aliases:["frontend developer","web developer","käyttöliittymäkehittäjä"]},
    {category:"software",fi:"Web-kehittäjä",en:"Web Developer",skills:["html","css","javascript","typescript","react","wordpress","accessibility"],aliases:["web developer","web-kehittäjä"]},
    {category:"software",fi:"Sovelluskehittäjä",en:"Application Developer",skills:["python","javascript","typescript","rest api","sql","git"],aliases:["application developer","sovelluskehittäjä"]},
    {category:"software",fi:"Junior QA-testaaja",en:"Junior QA Tester",skills:["testing","test automation","playwright","python","javascript","accessibility"],aliases:["qa tester","software tester","ohjelmistotestaaja"]},
    {category:"support",fi:"IT-tukihenkilö",en:"IT Support Specialist",skills:["troubleshooting","windows","linux","networking","microsoft 365","customer service"],aliases:["it support","help desk","service desk","käyttäjätuki"]},
    {category:"support",fi:"Tekninen tukihenkilö",en:"Technical Support Specialist",skills:["troubleshooting","hardware","linux","networking","documentation","customer service"],aliases:["technical support","tekninen tuki"]},
    {category:"support",fi:"IT-koordinaattori",en:"IT Coordinator",skills:["documentation","microsoft 365","project coordination","customer service","troubleshooting"],aliases:["it coordinator","it-koordinaattori"]},
    {category:"iot",fi:"IoT-asiantuntija",en:"IoT Specialist",skills:["iot","arduino","raspberry pi","sensors","python","automation"],aliases:["iot specialist","iot developer"]},
    {category:"iot",fi:"Robotiikan teknikko",en:"Robotics Technician",skills:["robotics","troubleshooting","hardware","sensors","automation","programming"],aliases:["robotics technician","robot technician","robotiikan teknikko"]},
    {category:"iot",fi:"Tekninen dokumentoija",en:"Technical Writer",skills:["documentation","technical writing","english","finnish","editing","rest api"],aliases:["technical writer","tekninen kirjoittaja"]},
    {category:"communications",fi:"Viestintäassistentti",en:"Communications Assistant",skills:["communications","writing","editing","social media","content creation","finnish","english"],aliases:["communications assistant","viestintäassistentti"]},
    {category:"communications",fi:"Viestintäkoordinaattori",en:"Communications Coordinator",skills:["communications","content calendar","social media","writing","project coordination","english"],aliases:["communications coordinator","viestintäkoordinaattori"]},
    {category:"communications",fi:"Sisällöntuottaja",en:"Content Creator",skills:["content creation","writing","editing","photography","video editing","social media"],aliases:["content creator","sisällöntuottaja"]},
    {category:"communications",fi:"Verkkosisällöntuottaja",en:"Web Content Specialist",skills:["content management","wordpress","seo","accessibility","writing","editing"],aliases:["web content specialist","website content","verkkosisällöntuottaja"]},
    {category:"marketing",fi:"Markkinointiassistentti",en:"Marketing Assistant",skills:["digital marketing","content creation","social media","campaigns","writing","analytics"],aliases:["marketing assistant","markkinointiassistentti"]},
    {category:"marketing",fi:"Digitaalisen markkinoinnin asiantuntija",en:"Digital Marketing Specialist",skills:["digital marketing","seo","analytics","google ads","social media","campaigns"],aliases:["digital marketing specialist","digitaalinen markkinointi"]},
    {category:"marketing",fi:"Hakukoneoptimoinnin asiantuntija",en:"SEO Specialist",skills:["seo","keyword research","content strategy","analytics","technical seo","writing"],aliases:["seo specialist","hakukoneoptimointi"]},
    {category:"marketing",fi:"Sosiaalisen median asiantuntija",en:"Social Media Specialist",skills:["social media","content creation","content calendar","analytics","video editing","writing"],aliases:["social media specialist","someasiantuntija"]},
    {category:"media",fi:"Mediatuottaja",en:"Media Producer",skills:["media production","video production","photography","video editing","audio editing","project coordination"],aliases:["media producer","mediatuottaja"]},
    {category:"media",fi:"Videoeditoija",en:"Video Editor",skills:["video editing","premiere pro","davinci resolve","storytelling","audio editing","motion graphics"],aliases:["video editor","videoeditoija"]},
    {category:"media",fi:"Audiovisuaalisen tuotannon koordinaattori",en:"AV Production Coordinator",skills:["av production","live production","streaming","video production","audio editing","project coordination"],aliases:["av production coordinator","av-tuotanto"]},
    {category:"media",fi:"Graafinen suunnittelija",en:"Graphic Designer",skills:["graphic design","visual design","typography","photoshop","illustrator","branding"],aliases:["graphic designer","graafinen suunnittelija"]}
  ];
  const categories = {
    all:{fi:"Kaikki alat",en:"All fields"},
    software:{fi:"Ohjelmistokehitys",en:"Software development"},
    support:{fi:"IT-tuki",en:"IT support"},
    iot:{fi:"IoT ja robotiikka",en:"IoT and robotics"},
    communications:{fi:"Viestintä ja sisällöt",en:"Communications and content"},
    marketing:{fi:"Markkinointi",en:"Marketing"},
    media:{fi:"Media ja AV",en:"Media and AV"}
  };
  const sources = [
    {name:"Remotive",url:"https://remotive.com/remote-jobs",noteFi:"Dokumentoitu julkinen API, mutta automaattinen haku on oletuksena pois käytöstä, kunnes käyttöehtojen soveltuvuus on varmistettu. Jos käytät API:a, säilytä Remotive-lähdemerkintä ja alkuperäinen linkki; enintään 4 pyyntöä päivässä.",noteEn:"Documented public API, but automated fetching is disabled by default until the applicable terms are confirmed. If enabled, preserve Remotive attribution and the original listing link; no more than 4 requests per day."},
    {name:"Remote OK",url:"https://remoteok.com/",noteFi:"Julkiset JSON/RSS-syötteet. Säilytä Remote OK -lähdemerkintä ja alkuperäinen ilmoituslinkki.",noteEn:"Public JSON/RSS feeds. Preserve Remote OK attribution and the original job-post link."},
    {name:"Jobs Portal Finland",url:"https://www.jobsportal.fi/",noteFi:"Manuaalinen haku palvelun omalla sivustolla.",noteEn:"Search manually on the provider's own website."},
    {name:"Work in Finland",url:"https://www.workinfinland.com/en/open-jobs/",noteFi:"Manuaalinen haku; ei automaattista keräämistä tässä projektissa.",noteEn:"Manual search; no automated collection in this project."},
    {name:"EURES",url:"https://eures.europa.eu/",noteFi:"Manuaalinen haku Euroopan työpaikkoihin.",noteEn:"Manual search for jobs across Europe."},
    {name:"Työmarkkinatori",url:"https://tyomarkkinatori.fi/",noteFi:"Manuaalinen haku. API-käyttöä ei aktivoida ilman virallista hyväksyntää ja tunnuksia.",noteEn:"Manual search. API use is not enabled without formal approval and credentials."}
  ];
  const state = {category:"all",query:"",language:document.documentElement.lang==="en"?"en":"fi"};
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const normalise = (value) => String(value).normalize("NFKC").toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const t = (fi,en) => state.language==="fi"?fi:en;
  const skillSynonyms = {
    "javascript":["javascript","js"],"typescript":["typescript"],"testing":["testing","testaus","ohjelmistotestaus"],"test automation":["test automation","testiautomaatio"],"accessibility":["accessibility","saavutettavuus"],"ui/ux":["ui ux","käyttöliittymäsuunnittelu","käytettävyys"],"troubleshooting":["troubleshooting","vianmääritys","ongelmanratkaisu"],"hardware":["hardware","laitteisto"],"networking":["networking","verkot","tietoverkot"],"customer service":["customer service","asiakaspalvelu"],"iot":["iot","esineiden internet"],"sensors":["sensors","anturit"],"automation":["automation","automaatio"],"robotics":["robotics","robotiikka"],"documentation":["documentation","dokumentointi"],"technical writing":["technical writing","tekninen kirjoittaminen"],"communications":["communications","viestintä"],"writing":["writing","kirjoittaminen","tekstintuotanto"],"editing":["editing","editointi","toimitustyö"],"social media":["social media","sosiaalinen media"],"content creation":["content creation","sisällöntuotanto"],"content management":["content management","sisällönhallinta"],"seo":["seo","hakukoneoptimointi"],"keyword research":["keyword research","avainsanatutkimus"],"digital marketing":["digital marketing","digitaalinen markkinointi"],"analytics":["analytics","analytiikka"],"campaigns":["campaigns","kampanjat","kampanjasuunnittelu"],"photography":["photography","valokuvaus"],"video editing":["video editing","videoeditointi","videon editointi"],"media production":["media production","mediatuotanto"],"video production":["video production","videotuotanto"],"audio editing":["audio editing","äänen editointi","äänieditointi"],"graphic design":["graphic design","graafinen suunnittelu"],"visual design":["visual design","visuaalinen suunnittelu"],"project coordination":["project coordination","projektikoordinointi","projektinhallinta"],"live production":["live production","suoratuotanto"],"streaming":["streaming","suoratoisto"]
  };
  function profileTerms(){return new Set(String($("skills")?.value||"").split(/[,;\n]/).map(normalise).filter(Boolean));}
  function roleMatches(role,terms){
    const matches=role.skills.filter(skill=>[skill,...(skillSynonyms[skill]||[])].some(alias=>terms.has(normalise(alias))));
    const aliases=role.aliases.filter(alias=>terms.has(normalise(alias)));
    return {count:matches.length,matched:matches,aliasMatches:aliases};
  }
  function renderCategories(){
    const select=$("role-category"); if(!select)return;
    select.innerHTML=Object.entries(categories).map(([key,label])=>'<option value="'+key+'">'+esc(t(label.fi,label.en))+'</option>').join("");
    select.value=state.category;
  }
  function renderRoles(){
    const grid=$("role-results"),summary=$("role-summary"); if(!grid||!summary)return;
    const terms=profileTerms(),query=normalise(state.query);
    const filtered=roles.map(role=>({...role,fit:roleMatches(role,terms)}))
      .filter(role=>(state.category==="all"||role.category===state.category))
      .filter(role=>!query||normalise([role.fi,role.en,...role.aliases,...role.skills].join(" ")).includes(query))
      .sort((a,b)=>b.fit.count-a.fit.count||a.en.localeCompare(b.en));
    summary.textContent=t(filtered.length+" työnimikettä · järjestetty profiilin avainsanojen mukaan",filtered.length+" role titles · sorted by profile keyword overlap");
    grid.innerHTML=filtered.map(role=>{
      const pct=Math.min(100,Math.round(role.fit.count/Math.max(1,role.skills.length)*100));
      const label=categories[role.category];
      return '<article class="role-card"><div class="role-card-top"><span class="role-category">'+esc(t(label.fi,label.en))+'</span><span class="role-score">'+role.fit.count+'/'+role.skills.length+' '+t("osumaa","matches")+'</span></div><h3>'+esc(t(role.fi,role.en))+'</h3><p class="role-alt">'+esc(state.language==="fi"?role.en:role.fi)+'</p><div class="role-meter" role="img" aria-label="'+pct+'% '+esc(t("avainsanoista","of keywords"))+'"><span style="width:'+pct+'%"></span></div><p class="role-skills">'+role.skills.map(skill=>'<span class="'+(role.fit.matched.some(m=>normalise(m)===normalise(skill))?'is-match':'')+'">'+esc(skill)+'</span>').join("")+'</p><button class="role-use" type="button" data-role-index="'+roles.indexOf(role)+'">'+esc(t("Käytä nimikettä vertailussa →","Use title in comparison →"))+'</button></article>';
    }).join("")||'<p class="empty-state">'+esc(t("Hakuehdoilla ei löytynyt työnimikkeitä. Kokeile toista hakusanaa tai alaa.","No role titles match these filters. Try another keyword or field."))+'</p>';
    grid.querySelectorAll("[data-role-index]").forEach(button=>button.addEventListener("click",()=>{
      const role=roles[Number(button.dataset.roleIndex)];
      if($("job-title"))$("job-title").value=t(role.fi,role.en);
      $("workspace")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    }));
  }
  function renderSources(){
    const grid=$("source-cards");if(!grid)return;
    grid.innerHTML=sources.map(source=>'<article class="source-card"><div class="source-icon" aria-hidden="true">'+esc(source.name.slice(0,1))+'</div><div><h3>'+esc(source.name)+'</h3><p>'+esc(t(source.noteFi,source.noteEn))+'</p><a href="'+esc(source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(t("Avaa lähde ja hae itse ↗","Open source and search manually ↗"))+'</a></div></article>').join("");
  }
  function render(){state.language=document.documentElement.lang==="en"?"en":"fi";renderCategories();renderRoles();renderSources();}
  $("role-category")?.addEventListener("change",event=>{state.category=event.target.value;renderRoles();});
  $("role-search")?.addEventListener("input",event=>{state.query=event.target.value;renderRoles();});
  $("skills")?.addEventListener("input",renderRoles);
  $("demo-language")?.addEventListener("click",()=>setTimeout(render,0));
  const observer=new MutationObserver(render);observer.observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  render();
})();
