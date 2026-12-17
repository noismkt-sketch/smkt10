const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const store=path.join(__dirname,'visits-data.json')
let data=fs.existsSync(store)?JSON.parse(fs.readFileSync(store,'utf8')):{total:0,days:{}}
const assets=new Set(['index','about','checklist','glossary','news','password','phishing','privacy','quiz','resources','social'].map(n=>n+'.html').concat('art.png','qr.js','plus.js','style.css','app.js'))
http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html'
 res.setHeader('Cache-Control','no-store')
 if(name==='ratings.json'){
  const db=path.join(__dirname,'ratings-data.json')
  res.setHeader('Content-Type','application/json')
  try{
   const counts=fs.existsSync(db)?JSON.parse(fs.readFileSync(db,'utf8')):[0,0,0,0,0]
   if(req.method==='POST'){
    const vote=req.headers['x-safesurf']
    if(!/^[1-5]$/.test(vote))return res.writeHead(400).end()
    counts[Number(vote)-1]++
    fs.writeFileSync(db+'.tmp',JSON.stringify(counts));fs.renameSync(db+'.tmp',db)
   }else if(req.method!=='GET')return res.writeHead(405).end()
   return res.end(JSON.stringify({counts}))
  }catch{return res.writeHead(503).end()}
 }
 if(name==='views.json'){
  res.setHeader('Content-Type','application/json')
  if(req.method==='GET')return res.end('{"safeSurf":1}')
  if(req.method!=='POST'||req.headers['x-safesurf']!=='view')return res.writeHead(403).end()
  const day=new Date(Date.now()+25200000).toISOString().slice(0,10)
  const next={total:data.total+1,days:{...data.days,[day]:(data.days[day]||0)+1}}
  const dates=Object.keys(next.days).sort()
  for(const d of dates.slice(0,-7))delete next.days[d]
  try{fs.writeFileSync(store+'.tmp',JSON.stringify(next));fs.renameSync(store+'.tmp',store);data=next}
  catch{return res.writeHead(503).end()}
  return res.end(JSON.stringify(data))
 }
 if(!assets.has(name)||req.method!=='GET')return res.writeHead(404).end()
 res.setHeader('Content-Type',({js:'text/javascript',css:'text/css',png:'image/png',html:'text/html; charset=utf-8'})[name.split('.').pop()])
 fs.createReadStream(path.join(__dirname,name)).on('error',()=>res.writeHead(404).end()).pipe(res)
}).listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1',function(){console.log('SafeSurf http://'+this.address().address+':'+this.address().port)})

