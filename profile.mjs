import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import * as logos from 'simple-icons'
const c={
  "name": "Tạ Thành Phát",
  "accounts": ["tfatne204", "xbossPhat"],
  "role": "Full-stack Developer",
  "focus": "ERP  /  SAP + Odoo 17",
  "about": [
    ["SAP", "My current focus is SAP ERP."],
    ["Odoo 17", "I fixed accounting and invoicing issues with Python and PostgreSQL."],
    ["Full-stack", "I build web and mobile apps, from user interfaces to REST APIs."]
  ],
  "stack": [["SAP","Sap"],["Odoo","Odoo"],["Python","Python"],[".NET","Dotnet"],["JavaScript","Javascript"],["Flutter","Flutter"],["Go","Go"],["PostgreSQL","Postgresql"]],
  "projects": [
    {
      "name":"Blood Donation",
      "path":"tfatne204/WEB_HIENMAUNHANDAO_TATHANHPHAT",
      "lines":["Register donors with OCR and","manage event capacity."],
      "tools":"ASP.NET Core  /  SQL Server"
    },
    {
      "name":"MoneyPod",
      "path":"xbossPhat/moneypod_app",
      "lines":["Track shared expenses and split","bills between group members."],
      "tools":"Flutter  /  Go  /  PostgreSQL"
    }
  ]
}
const face=[
  "....................................................",
  "....................................................",
  ".....................4322334........................",
  "...................42000000125......................",
  ".................42000111000114.....................",
  "................3000000000000015....................",
  "...............3101000000000000253334...............",
  "..............2000100000000000000000125.............",
  ".............200000000000000000000001115............",
  "............3010100010000000000000010001............",
  "............10010001000000000000000000002...........",
  "...........300011000000000000000000000001...........",
  "...........1001111110000000000000000000002..........",
  "...........1011101110000000111100000000001..........",
  "..........400100111101111122232221100000003.........",
  "..........200001111112222234444433200000002.........",
  "..........100001111123223345554443320000013.........",
  "..........30000101114323455555444333200001..........",
  "...........1000112123334555555444333210001..........",
  "...........2001122134335555555444433310002..........",
  "...........4013333234345666555444443320004..........",
  "............12544422324666655444444442000...........",
  "............23655433334566655322233443103...........",
  "............4354333333556655543333234310............",
  "............3102332211256554322222234412............",
  "............3013334443212222222322101215............",
  "............5134223223300001223333320125............",
  "............6347434112312211111121331234............",
  "............7437545434413411121132332336............",
  ".............52655655531651123333333233.............",
  ".............73456655624752134444442334.............",
  ".............76225666437653124544542446.............",
  ".............6664333336765321234332344..............",
  ".............7667765566665433332223445..............",
  "..............666666666765433455544445..............",
  "..............66666666445433334544444...............",
  "..............66666666334212334444446...............",
  "..............6666667666543344444444................",
  "..............7666666666654444444434................",
  "...............66666666655444444443.................",
  "...............66666543332233444334.................",
  "................66665444322123333345................",
  "................556665554433333333433...............",
  "...........777754656654333333333225505777...........",
  "...........777715756665554433332236501577...........",
  "...........777217755666655433322356400157...........",
  "...........762028766555554333222566300015...........",
  "..........531103886555444322222565620000024.........",
  ".......531001104888555443222235656510000000124......",
  ".....4200011110488874554332235555630000000000013....",
  "..4210001111110488887444434555555510000000000000124.",
  "2100000011111104888887444677766554000000000000000001"
]
const {accounts}=c
const token=process.env.GITHUB_TOKEN
if (!token) throw Error('Run with GitHub Actions')
const query = `query($login:String!){
  user(login:$login){
    repositories(first:100,privacy:PUBLIC,isFork:false,ownerAffiliations:[OWNER]){
      totalCount nodes{name}
    }
    contributionsCollection {
      contributionCalendar { weeks { contributionDays {date contributionCount contributionLevel} } }
    }
  }
}`
const levels=['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE']
const data=[]
for(const user of accounts){
  const res=await fetch('https://api.github.com/graphql',{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify({query,variables:{login:user}})
  })
  if(!res.ok) throw Error('GitHub HTTP '+res.status)
  const json=await res.json()
  if(json.errors||!json.data?.user) throw Error(JSON.stringify(json.errors))
  const {repositories,contributionsCollection}=json.data.user
  const days=contributionsCollection.contributionCalendar.weeks.flatMap(week=>week.contributionDays)
    .map(d=>({date:d.date,count:d.contributionCount,level:levels.indexOf(d.contributionLevel)}))
  if(days.length<360||days.some(d=>d.level<0)) throw Error('Incomplete contribution calendar')
  const repos=repositories.totalCount-Number(repositories.nodes.some(r=>r.name.toLowerCase()===user.toLowerCase()))
  data.push({user,repos,days})
}

mkdirSync('profile/cards',{recursive:true})
const font=['latin','vietnamese'].map(set=>'@font-face{font-family:'+set+';src:url(data:font/woff2;base64,'+readFileSync('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-'+set+'-600-normal.woff2').toString('base64')+') format("woff2")}').join('')
const css=font+'text{font-family:latin,vietnamese,monospace}'+
 '@keyframes build{0%,99%,100%{opacity:.12;transform:scaleY(.65)}6%,92%{opacity:1;transform:scale(1)}}'+
 '@media(prefers-reduced-motion:no-preference){.b{transform-box:fill-box;transform-origin:center;animation:build 12s ease-in-out infinite both;animation-delay:var(--d)}}'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pop=(ms,s)=>'<g class="b" style="--d:'+ms+'ms">'+s+'</g>'
const box=(x,y,w,h,color,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+color+'"/>'
const px=(x,y,k,color)=>box(x,y,k,k,color,Math.max(1,Math.floor(k/6)))
const logo=(name,x,y,size,color)=>'<path fill="'+color+'" transform="translate('+x+' '+y+') scale('+(size/24)+')" d="'+logos['si'+name].path+'"/>'
const letters=[[30,17,17,30,16,16,16],[17,17,17,31,17,17,17],[14,17,17,31,17,17,17],[31,4,4,4,4,4,4]]
const alt={}
for(const mode of ['dark','light']){
 const dark=mode==='dark'
 const [bg,edge,ink,muted,accent,tile]=dark?['#160e12','#48232b','#fff2e9','#debabd','#ff6867','#2d171e']:['#fff7f1','#edcec6','#251219','#764c4b','#b31325','#f7e3dc']
 const skin=dark?['#742333','#8f2537','#be3042','#df4753','#f26768','#fb8d83','#ffb5a1','#ffdac3','#fff1df']:['#38131d','#691827','#9e2332','#c33540','#d94f50','#ed7669','#fa9d88','#ffbfaa','#ffe1cd']
 const heat=dark?['#392027','#95303e','#cd3645','#fa5659','#ffb399']:['#f2deda','#f79a8b','#e55b54','#c82933','#8f1626']
 const txt=(x,y,size,val,color=ink,anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+color+'">'+esc(val)+'</text>'
 const arrow=(x,y)=>'<path d="M0 27L27 0M4 0H27V23" transform="translate('+x+' '+y+')" fill="none" stroke="'+accent+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
 function card(id,w,h,title,body){
  alt[id]=title
  const frame=box(0,0,w,h,edge,25)+box(2,2,w-4,h-4,bg,23)
  writeFileSync('profile/cards/'+id+'-'+mode+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img"><title>'+esc(title)+'</title><style>'+css+'</style>'+frame+body+'</svg>\n')
 }
 let header=''
 face.forEach((row,y)=>{
  let strip=''
  for(let x=0;x<row.length;x++) strip+=px(30+x*8,29+y*8,7,row[x]==='.'?tile:skin[+row[x]])
  header+=pop(y*15,strip)
 })
 header+=txt(504,77,33,c.name)+txt(1224,76,21,'HO CHI MINH CITY, VN',muted,'end')
 for(let x=0;x<29;x++){
   let col=''
   for(let y=0;y<7;y++){
    const glyph=letters[Math.floor(x/6)]
    const on=glyph&&x%6<5&&(glyph[y] & (16>>x%6))
    const k=(x*73+y*59+x*y*29)%17
    col+=px(505+x*25,115+y*25,21,on?(dark?['#ff565e','#ff7167','#ff8877']:['#ae0d20','#cc2431','#e74640'])[Math.floor(y/3)]:x>=24&&k<5?heat[1]:tile)
   }
   header+=pop(280+x*42,col)
 }
 header+=txt(504,358,49,c.role)+txt(506,413,33,c.focus,accent)
 card('header',1280,474,c.name+' | '+c.role+' | '+c.focus,header)
 c.accounts.forEach((u,i)=>card('account'+i,630,112,'GitHub @'+u,pop(120,logo('Github',38,30,52,ink))+txt(118,70,39,'@'+u)+arrow(558,42)))
 let about=txt(45,60,25,'$ git log --oneline',muted)+txt(1232,60,23,'HEAD → main',accent,'end')+box(57,111,4,150,edge,1)
 c.about.forEach(([topic,detail],i)=>{
  const y=125+i*72
  about+=pop(i*240,px(48,y-20,22,i?heat[2]:accent)+txt(94,y,27,topic,accent)+txt(303,y,23,detail))
 })
 card('experience',1280,311,c.about.map(line=>line.join(' — ')).join(' '),about)
 let stack=''
 c.stack.forEach(([label,id],i)=>{
  const x=30+154*i
  stack+=pop(95*i,box(x,24,140,140,tile,16)+logo(id,x+41,46,58,i<2?accent:ink)+txt(x+70,141,21,label,ink,'middle'))
 })
 card('stack',1280,188,c.stack.map(a=>a[0]).join(', '),stack)
 c.projects.forEach(({name,path,lines,tools},i)=>{
  let body=txt(35,54,23,'@'+path.split('/')[0],muted)+arrow(558,30)+txt(34,119,41,name)
  body+=txt(35,175,27,lines[0])+txt(35,213,27,lines[1])+pop(180,txt(35,280,25,tools,accent))
  card('project'+i,630,320,name+' — '+lines.join(' ')+' '+tools,body)
 })
 if(data){
  let body='',summaries=[]
  data.forEach(({user,repos,days},index)=>{
   const top=24+index*240
   const total=days.reduce((n,d)=>n+d.count,0)
   const first=new Date(days[0].date+'T00:00:00Z').getUTCDay()
   const summary=total+' contribution'+(total===1?'':'s')
   let run=0,best=0
   days.forEach(({level,count},i)=>{
    const col=Math.floor((i+first)/7),row=(i+first)%7
    run=count?run+1:0
    best=Math.max(best,run)
    const block=px(43+col*16,top+78+row*16,13,heat[level])
    body+=level?pop(col*25,block):block
   })
   body+=txt(43,top+45,32,'@'+user)+txt(1232,top+45,26,summary,accent,'end')
   body+=txt(1232,top+111,24,repos+' public repo'+(repos===1?'':'s'),ink,'end')+txt(1232,top+161,22,'Best streak  '+best+'d',muted,'end')
   summaries.push('@'+user+' — '+summary+', '+repos+' public '+(repos===1?'repository.':'repositories.'))
  })
  const dates=data[0].days
  body+=box(43,244,1194,2,edge)+txt(43,504,20,dates[0].date+'  /  '+dates.at(-1).date,muted)+txt(1232,504,20,'Repo counts exclude forks and profile repos',muted,'end')
  card('activity',1280,540,summaries.join(' '),body)
 }
 alt.activity='GitHub activity, public repositories and longest streak for both accounts'
 let footer=txt(36,62,25,'$ git push origin main',muted)
 for(let x=0;x<24;x++) footer+=pop(60*x,px(402+x*20,43,15,heat[1+Math.floor(x/6)]))
 footer+=txt(1240,62,25,'Everything up-to-date',accent,'end')
 card('push',1280,104,'git push origin main · Everything up-to-date',footer)
}
function picture(id,url){
 const path='profile/cards/'+id
 const img='<picture><source media="(prefers-color-scheme: dark)" srcset="'+path+'-dark.svg?v=2"><img width="'+(url?'49%':'100%')+'" alt="'+esc(alt[id])+'" src="'+path+'-light.svg?v=2"></picture>'
 return url?'<a href="https://github.com/'+url+'">'+img+'</a>':img
}
const pair=(id,urls)=>'<p align="center">'+urls.map((link,i)=>picture(id+i,link)).join(' ')+'</p>'
const readme=[picture('header'),'<p align="center"><strong>I’m Tạ Thành Phát, a full-stack developer focused on ERP.</strong><br>I work with SAP and Odoo 17. Both GitHub accounts below are mine.</p>',pair('account',c.accounts),picture('experience'),picture('stack'),'### Selected projects',pair('project',c.projects.map(p=>p.path)),'### GitHub activity',picture('activity'),picture('push')].join('\n\n')
writeFileSync('README.md',readme+'\n')
writeFileSync('profile/FONT-LICENSE',readFileSync('node_modules/@fontsource/jetbrains-mono/LICENSE'))
