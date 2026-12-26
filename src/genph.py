import json,re,subprocess,hashlib
D=json.loads(subprocess.check_output(['node','-e','eval(require("fs").readFileSync("data.js","utf8").replace(/^(const|let) /gm,"var "));console.log(JSON.stringify([Object.entries(EX).map(([k,e])=>[k,e[0],e[3],e[7]||{}]),FOOD.map(f=>[f[0],f[7]])]))']))
F=[];ix={}
def fi(t):
    if t not in ix: ix[t]=len(F);F.append(t)
    return ix[t]
MP={}
for l in open('ph_m.txt').read().strip().split('\n'):
    a=l.split('|')
    for k in a[0].split(','):
        assert k in [e[0] for e in D[0]],k
        assert k not in MP,k
        MP[k]=[fi(a[1]),a[2]]+a[3:4]
nb={e[1]:e[0] for e in D[0]}
MP[nb['Leg Press 45 pivot Pure Kraft']]=[fi('Pendelbeinp.jpg'),'g','Presse à pivot gym80, photographiée en salle.']
N={f[0]:i for i,f in enumerate(D[1])};FP={}
for l in open('ph_f.txt').read().strip().split('\n'):
    a,t=l.rsplit('|',1)
    for k in a.split(','):
        assert k in N,k
        assert k not in FP,k
        FP[k]=fi(t)
base=[e for e in D[0] if not e[3].get('bs')]
no=[f"{e[0]}={e[1]}({e[2]})" for e in base if e[0] not in MP]
tot=sum(1 for e in D[0] if (e[3].get('bs') or e[0]) in MP or e[0] in MP)
print('exos avec photo',tot,'/',len(D[0]));print('sans:',no)
print('aliments',len(FP),'/',len(N),[k for k in N if k not in FP])
print(len(F),'photos', [t for t in F if len(t.encode())>160])
h=[hashlib.md5(t.replace(' ','_').encode()).hexdigest()[:2] for t in F]
L=[i for i,t in enumerate(F) if re.search(r'(MachineExercise|MachineUprightRow|MachinePushdown|DumbbellFlye|DumbbellTricepsExtension|CalfRaise|PreacherBenchBicepsCurl)\.JPG$',t)]
open('photos.js','w').write('/* photos Wikimedia Commons : titre du fichier */\nconst PF='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\nconst PH5='+json.dumps(''.join(h))+',PL='+json.dumps(L)+';\nconst MP='+json.dumps(MP,ensure_ascii=False,separators=(',',':'))+';\nconst FP=['+','.join(str(FP.get(k,-1)) for k in N)+'];\n')
