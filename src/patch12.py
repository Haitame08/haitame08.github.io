import segno
s=open('app.js').read();P=open('prog12.js').read()
q=[list(r) for r in segno.make('https://haitame08.github.io',error='m',micro=False).matrix];n=len(q)
P=P.replace('__QN__',str(n)).replace('__QR__',''.join(f'M{x} {y}h1v1h-1z' for y in range(n) for x in range(n) if q[y][x]))
def r(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a[:140]);s=s.replace(a,b)
def cutf(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);i=s.index(a);j=s.index(b,i);s=s[:i]+s[j:]
r("nom:'',ph:'',br:[],loc:{n:'Grenoble',la:45.19,lo:5.72},","nom:'',ph:'',br:[],wel:0,loc:null,")
# une appli déjà utilisée garde sa ville et ne voit pas l'accueil
r("function load(){try{","const old=j=>{const d=Object.assign(fresh(),j);if(!('wel'in j))d.wel=1;if(!('loc'in j))d.loc={n:'Grenoble',la:45.19,lo:5.72};return d};\nfunction load(){try{")
r("if(r)D=Object.assign(fresh(),JSON.parse(r))","if(r)D=old(JSON.parse(r))");r("if(b)D=Object.assign(fresh(),JSON.parse(b))","if(b)D=old(JSON.parse(b))")
r("D=Object.assign(fresh(),PK);mig();","D=old(PK);D.wel=1;mig();")
r("async function meteo(force){const L=D.loc,k=","async function meteo(force){const L=D.loc;if(!L)return;const k=")
r("if(k!==D.loc.la+","if(!D.loc||k!==D.loc.la+")
r("<button class=\"wx\" data-a=\"wsheet\" aria-label=\"Météo détaillée\">${to?","<button class=\"wx\" data-a=\"${D.loc?'wsheet':'moi'}\" aria-label=\"${D.loc?'Météo détaillée':'Choisir ma ville'}\">${!D.loc?'':to?")
r("<span class=\"s\">${esc(D.loc.n)}</span></button>","<span class=\"s\">${D.loc?esc(D.loc.n):'Ma ville'}</span></button>")
r("placeholder=\"${esc(D.loc.n)}\"","placeholder=\"${D.loc?esc(D.loc.n):'Lyon'}\"")
r("$('#app').innerHTML=inS?vSes()","$('#app').innerHTML=V.how?vInst().replace(/<button class=\"lnk mt2\"[\\s\\S]*?<\\/p>/,'<button class=\"btn o mt2\" data-a=\"howok\">Retour à l’appli</button>'):!D.wel?vStart():inS?vSes()")
r("const redraw=()=>{if(V.t==='home'","const redraw=()=>{if(D.wel&&V.t==='home'")
r("MT=null;save();meteo(1);closeS();render(1);toast('Météo réglée","MT=null;if($('#nom'))D.nom=$('#nom').value.trim().slice(0,30);save();meteo(1);closeS();render(1);toast('Météo réglée")
cutf("settings(){const sa=","snd(){D.snd")
r("wipeok(){D=fresh();UN=[];","wipeok(){D=fresh();UN=[];V.w=null;V.ed=null;MT=null;")
r("${lia('pgnew','Push, Pull, Leg de départ','Les 6 séances d’origine','data-k=\"d\"')}","${lia('pgnew','Full body','3 séances pour tout le corps','data-k=\"f\"')}${lia('pgnew','Push Pull Leg','Les 6 séances d’origine','data-k=\"d\"')}</div><p class=\"g s mt2\">Avec tes proches</p><div class=\"list mt\">${lia('sendprog','Envoyer mon programme','Sans tes charges ni tes notes')}${lia('recv','Coller un programme reçu')}")
r("\nfunction chartIn(e){",P+"\nfunction chartIn(e){")
r("render();\nmeteo();","render();boot2();\nmeteo();")
open('app.js','w').write(s)
c=open('app.css').read()
c+='''.wel{padding-top:calc(var(--st,0px) + 28px)}.wel img{display:block;border-radius:22%;margin-bottom:18px}.wel .lnk{min-height:44px;text-align:left}
.stl{list-style:none;padding:0;margin-left:0;display:grid;gap:18px}.stl li{display:flex;gap:14px;align-items:flex-start;line-height:1.4}.stn{width:46px;height:46px;border-radius:14px;background:var(--acier2);display:grid;place-items:center;flex:none}.stn svg{width:24px;height:24px;fill:none;stroke:var(--craie);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.wp{display:flex;align-items:center;gap:14px;width:100%;text-align:left;padding:14px 16px;margin-bottom:10px;border-radius:16px;background:var(--acier);line-height:1.35}.wp .s{color:var(--gris)}.wp b{overflow-wrap:anywhere}.wp i{width:24px;height:24px;border-radius:50%;border:2.5px solid var(--gris);flex:none}.wp.on{background:var(--acier2);box-shadow:inset 0 0 0 2.5px var(--craie)}.wp.on i{border:7px solid var(--craie)}
.gh{margin:26px 0 8px;font-weight:800;font-size:17px}.qrb{display:grid;place-items:center}.qrb svg{width:168px;background:#fff;padding:14px;border-radius:16px}.list:empty{display:none}
@media(max-width:350px){.seg button{font-size:13px;padding-left:2px;padding-right:2px}}
'''
open('app.css','w').write(c)
