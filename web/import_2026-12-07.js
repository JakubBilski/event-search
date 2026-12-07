// Run 2026-12-07: import rows from web/rows_2026-12-07.txt; scores from web/scores_2026-12-07.txt ("n score" per line).
// node web/import_2026-12-07.js        -> list new rows (numbered)
// node web/import_2026-12-07.js write  -> write ledger
const fs=require("fs"),path=require("path");const p=path.join(__dirname,"../state/seen.json");const j=JSON.parse(fs.readFileSync(p,"utf8"));
const slug=s=>s.toLowerCase().replace(/ł/g,"l").normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const TODAY="2026-12-07";const ev=j.events;
const rows=fs.readFileSync(path.join(__dirname,"rows_2026-12-07.txt"),"utf8").split(/\r?\n/).filter(l=>l&&!l.startsWith("#")).map(l=>{const [date,time,title,venue,url,price,description]=l.split("|");return{date,time,title,venue,url,price,description}});
const known=Object.entries(ev);const generic=/repertuar\.html$|spotkajmy-sie\/$|kultura\.um/;
const words=s=>slug(s).split("-").filter(w=>w.length>3);
function match(r){const id=slug(r.title)+"|"+r.date+"|"+slug(r.venue);if(ev[id])return id;
 for(const [k,e] of known){if(e.date!==r.date)continue;
  if(!generic.test(r.url)&&e.url===r.url&&(!r.time||!e.time||e.time===r.time))return k;
  const a=words(r.title),b=new Set(words(e.title));const hit=a.filter(w=>b.has(w)).length;
  if(a.length&&hit/Math.min(a.length,b.size||1)>=0.6&&(!r.time||!e.time||e.time===r.time))return k;}
 return null}
const fresh=[];const seenIds=new Set();
rows.forEach(r=>{const m=match(r);if(m)return;const id=slug(r.title)+"|"+r.date+"|"+slug(r.venue);if(seenIds.has(id))return;seenIds.add(id);fresh.push({id,...r})});
console.error("rows",rows.length,"new",fresh.length);
if(process.argv[2]!=="write"){fresh.forEach((f,i)=>console.log(i,f.date,f.time,f.title,"@",f.venue));process.exit()}
const sc={};fs.readFileSync(path.join(__dirname,"scores_2026-12-07.txt"),"utf8").split(/\r?\n/).forEach(l=>{const m=l.match(/^(\d+)\s+([\d.]+)/);if(m)sc[m[1]]=+m[2]});
const rep=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,"reported_2026-12-07.json"),"utf8")));
fresh.forEach((f,i)=>{if(sc[i]===undefined)throw new Error("no score for "+i);
 ev[f.id]={title:f.title,date:f.date,time:f.time,venue:f.venue,url:f.url,price:f.price||undefined,firstSeen:TODAY,reported:rep.has(i),score:sc[i],scoredBy:"vibes-"+TODAY,description:f.description}});
j.lastRun=TODAY;const cut="2026-11-23";let pr=0;for(const k of Object.keys(ev))if(ev[k].date<cut){delete ev[k];pr++}
fs.writeFileSync(p,JSON.stringify(j,null,1));console.error("written; pruned",pr,"total",Object.keys(ev).length);
