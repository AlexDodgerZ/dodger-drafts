"""The model behind cull batch 008: how well Alex's keep-or-cut decisions on the 30 old sets (Alpha to Scourge, Homelands) can
be told from a card's scores, rarity, type, roles and how much it is played. Prints the cross-validated check.
Usage: python3 tools/keep_model.py FIRST.json CARDS_BEFORE_THE_CULL.json
  FIRST.json: from tools/first_set.py;  CARDS_BEFORE_THE_CULL.json: git show f91c70d:data/cards.json
Needs numpy and scikit-learn. Batch 008 used the boosted model with play rank taken as a place within the card's own era."""
import json, collections, numpy as np, re, sys, os
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import cross_val_predict, StratifiedKFold
from sklearn.metrics import roc_auc_score, accuracy_score
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
first=json.load(open(sys.argv[1]))
SETS=set("lea leb 2ed arn atq leg drk fem ice all mir vis wth tmp sth exo usg ulg uds mmq nem pcy inv pls apc ody tor jud ons lgn scg hml".split())
now={c['id']:c for c in json.load(open(R+'data/cards.json'))}
old={c['id']:c for c in json.load(open(sys.argv[2]))}
seed={c['id']:c for c in json.load(open(R+'data/pool-full/new_seeded.json'))}
kept=[c for o,c in now.items() if o in first and first[o]['set'] in SETS]
cut=[c for o,c in old.items() if o in first and first[o]['set'] in SETS and o not in now]
ROLES=['removal','burn','counterspell','card-advantage','ramp','combat-trick','sweeper','evasion','tutor','recursion','fixing','cheap-creature','bounce','tapper']
def feat(c):
    ty=c['type'].split(' // ')[0]; r=c.get('rarity','common')
    e=seed.get(c['id'],{}).get('edhrec_rank')
    pt=c.get('pt') or [None,None]
    def num(x):
        try: return float(x)
        except: return 0.0
    f={'ps':c['ps'],'pu':c['pu'],'gap':c['ps']-c['pu'],'cmc':min(c.get('cmc',0),9),
       'creature':int('Creature' in ty),'instant':int('Instant' in ty),'sorcery':int('Sorcery' in ty),'artifact':int('Artifact' in ty),'enchant':int('Enchantment' in ty),'aura':int('Aura' in ty),'land':int(bool(c.get('land'))),'legend':int('Legendary' in ty),
       'common':int(r=='common'),'uncommon':int(r=='uncommon'),'rare':int(r=='rare'),'mythic':int(r=='mythic'),
       'ncolors':len(c.get('colors',[])),'W':int('W' in c.get('colors',[])),'U':int('U' in c.get('colors',[])),'B':int('B' in c.get('colors',[])),'R':int('R' in c.get('colors',[])),'G':int('G' in c.get('colors',[])),
       'needs':int(bool(c.get('needs'))),'textlen':min(len(c.get('text') or ''),400)/100,'pow':num(pt[0]),'tou':num(pt[1]),
       'edh':np.log10(e) if e else 4.5,'noedh':int(not e)}
    for x in ROLES: f['r_'+x]=int(x in c.get('roles',[]))
    return f
tr=kept+cut; y=np.array([1]*len(kept)+[0]*len(cut))
F=[feat(c) for c in tr]; cols=list(F[0]); X=np.array([[f[k] for k in cols] for f in F],float)
cv=StratifiedKFold(5,shuffle=True,random_state=1)
def ev(name,m,Xs):
    p=cross_val_predict(m,Xs,y,cv=cv,method='predict_proba')[:,1]
    print(name,'AUC %.3f acc %.3f'%(roc_auc_score(y,p),accuracy_score(y,p>0.5))); return p
ev('ps only',LogisticRegression(max_iter=2000),X[:,[cols.index('ps')]])
ev('ps+pu+rarity',LogisticRegression(max_iter=2000),X[:,[cols.index(k) for k in ('ps','pu','common','uncommon','rare','mythic')]])
noedh=[i for i,k in enumerate(cols) if k not in ('edh','noedh')]
ev('all but popularity, logistic',LogisticRegression(max_iter=5000),X[:,noedh])
ev('all, logistic',LogisticRegression(max_iter=5000),X)
p=ev('all, boosted',GradientBoostingClassifier(n_estimators=300,max_depth=3,learning_rate=0.05,random_state=1),X)
ev('no popularity, boosted',GradientBoostingClassifier(n_estimators=300,max_depth=3,learning_rate=0.05,random_state=1),X[:,noedh])
# calibration of the boosted CV prediction
for lo,hi in ((0,.1),(.1,.2),(.2,.3),(.3,.5),(.5,.7),(.7,.9),(.9,1.01)):
    m=(p>=lo)&(p<hi); print(f"  predicted keep {lo:.1f}-{hi:.1f}: {m.sum()} cards, he kept {y[m].mean():.0%}")
m=LogisticRegression(max_iter=5000).fit(X,y); print(sorted(zip(np.round(m.coef_[0],2),cols),key=lambda t:-abs(t[0]))[:16])
print('edh coverage: train',1-np.mean(X[:,cols.index('noedh')]))
