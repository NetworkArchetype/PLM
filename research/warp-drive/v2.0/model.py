"""PLM-parameterized Alcubierre wall diagnostic; SI units; no hardware claims."""
import math, csv, json, hashlib
R=math.pi*(1+math.sqrt(5))/2/math.e
C=299792458.; G=6.67430e-11; MU0=4*math.pi*1e-7

def model(eta,kappa=1.,delta=1.,B=10.):
    assert delta>0
    w=R*(eta-1); beta=kappa*w
    # f=(1-tanh((r-a)/delta))/2, equatorial point r=a
    u=-C**4/(32*math.pi*G)*beta**2/(4*delta**2)
    return dict(eta=eta,kappa=kappa,delta_m=delta,W=w,beta=beta,wall_energy_J_m3=u,magnetic_energy_J_m3=B**2/(2*MU0),quantum_p1=math.sin(math.pi*w)**2)

def adapt(target=0.5,steps=30):
    eta=1.; records=[]; prev=-abs(target)
    for i in range(steps):
        old=eta; eta+=0.25*(target-R*(eta-1))/R
        score=-abs(target-R*(eta-1)); gradient=math.tanh(score)-math.tanh(prev)
        record=dict(cycle=i,observe_eta=old,orient_error=target-R*(old-1),decide_gain=.25,act_eta=eta,gradient=gradient,priority=7 if gradient>1e-12 else 5,score=score)
        record['checksum']=hashlib.sha256(json.dumps(record,sort_keys=True).encode()).hexdigest()[:16]; records.append(record);prev=score
    return records

if __name__=='__main__':
    from pathlib import Path
    root=Path(__file__).parent
    rows=[model(e) for e in (1,1.25,1.5,1+1/R,2,3)]
    assert model(1)['wall_energy_J_m3']==0
    assert abs(model(1+1/R)['beta']-1)<1e-12
    assert all(0<=r['quantum_p1']<=1 for r in rows)
    assert model(2)['wall_energy_J_m3']<0
    records=adapt(); assert abs(records[-1]['score'])<.0001
    for rec in records:
        payload={k:v for k,v in rec.items() if k!='checksum'}
        assert hashlib.sha256(json.dumps(payload,sort_keys=True).encode()).hexdigest()[:16]==rec['checksum']
    with (root/'results.csv').open('w') as f:
        writer=csv.DictWriter(f,fieldnames=rows[0]);writer.writeheader();writer.writerows(rows)
    (root/'ooda.json').write_text(json.dumps(records,indent=2))
    print('All assertions passed; final residual',records[-1]['score'])