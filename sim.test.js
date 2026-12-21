const test = require('node:test')
const assert = require('node:assert/strict')
const H = require('./sim')
const clinic = {type:'gp',x:13,y:13,dir:2}

function run(s,seconds){
  for(let i=0;i<seconds*20;i++)H.tick(s,.05)
}

function start(s=H.create()){
  for(const [type,x,y,dir] of [['desk',8,11,0],['gp',1,6,1],['drug',10,5,0]]){
    assert.equal(H.build(s,{type,x,y,dir}),'')
  }
  H.hire(s,'desk')
  H.hire(s,'doctor')
  H.hire(s,'nurse')
  return s
}

test('新医院完全留空，开业前不扣工资、不刷患者或事件',()=>{
  const s=H.create()
  run(s,100)
  assert.deepEqual([s.rooms,s.staff,s.items,s.patients],[[],[],[],[]])
  assert.equal(s.blocks.size,0)
  assert.equal(s.t,0)
  assert.ok(!s.offer&&!s.fish&&!s.open)
  const desk={type:'desk',x:5,y:10}
  assert.equal(H.build(s,desk),'')
  assert.deepEqual(H.openDoor(desk),{x:5,y:11})
  assert.ok(H.check(s,{type:'plant',x:4,y:10}))
  assert.ok(H.check(s,{type:'plant',x:5,y:11}))
  const cash=s.cash
  run(s,100)
  assert.equal(s.cash,cash)
  assert.equal(s.patients.length,0)
  assert.equal(H.demolish(s,s.rooms[0]),'')
  assert.equal(s.staff.length,0)
})

test('感应门先开后过，入院和出院分道，连续通行不夹人',()=>{
  const s=start()
  run(s,1)
  assert.deepEqual(s.patients[0].path[0],H.entry)
  const first=s.patients[0]
  let incoming=0,outgoing=0,partial=false,closed=false
  for(let i=0;i<1500;i++){
    const prev=new Map(s.patients.map(p=>[p.id,p.y]))
    H.tick(s,.05)
    if(s.gate>0&&s.gate<1)partial=true
    if(incoming&&s.gate===0)closed=true
    for(const p of s.patients){
      if((prev.get(p.id)-H.threshold)*(p.y-H.threshold)<0){
        assert.equal(s.gate,1)
        if(p.y<H.threshold){incoming++;assert.equal(p.x,8)}
        else{outgoing++;assert.equal(p.x,9)}
      }
    }
    if(i===690)H.respond(s,true)
  }
  assert.ok(incoming>6&&outgoing>=1&&partial&&closed)
  assert.equal(first.mode,'gone')
  assert.ok(s.cured>0)
})

test('建造与回收遵守通道、门向和资金限制',()=>{
  const s=H.create(),initial=s.cash
  assert.ok(H.build(s,{type:'plant',x:8,y:17}))
  assert.ok(H.build(s,{...clinic,dir:0}))
  assert.equal(s.cash,initial)
  assert.equal(H.build(s,clinic),'')
  assert.ok(H.build(s,clinic))
  assert.equal(s.cash,initial-H.rooms.gp[1])
  const r=s.rooms.at(-1)
  assert.equal(H.demolish(s,r),'')
  assert.equal(s.cash,initial-H.rooms.gp[1]+H.refund(r))
  s.cash=0
  assert.ok(H.build(s,clinic))
  assert.ok(H.hire(s,'doctor'))
})

test('院外患者经入口寻路，急诊和锦鲤奖励只能领取一次',()=>{
  const s=start()
  run(s,35)
  assert.ok(s.offer&&s.fish)
  H.catchFish(s)
  const boost=s.boost
  run(s,1)
  H.catchFish(s)
  assert.equal(s.boost,boost)
  H.respond(s,true)
  assert.ok(s.patients.filter(p=>p.event).every(p=>p.target==='desk'))
  run(s,101)
  assert.equal(s.event,null)
  assert.equal(s.ledger.filter(l=>l.what==='急诊奖金').length,s.rescues)
})

test('存档恢复后保持相同的模拟结果，员工能轮休复岗',()=>{
  const s=start()
  H.build(s,clinic);H.hire(s,'doctor')
  H.build(s,{type:'ward',x:0,y:0,dir:0});H.hire(s,'nurse')
  H.build(s,{type:'thaw',x:13,y:0,dir:0});H.hire(s,'doctor')
  run(s,40)
  const copy=H.rebuild(JSON.parse(JSON.stringify(s)))
  let rested=false
  for(let i=0;i<240;i++){
    run(s,1);run(copy,1)
    if(s.staff[0].mode==='rest')rested=true
  }
  assert.ok(rested)
  assert.equal(s.staff[0].mode,'work')
  assert.equal(JSON.stringify(s),JSON.stringify(copy))
  assert.ok(s.cured>30)
})

test('扩建、招聘和急诊能共同完成三次考核，全部科室均可接诊',()=>{
  const s=H.create()
  assert.equal(H.build(s,{type:'desk',x:8,y:11}),'')
  H.hire(s,'desk')
  const plan=[['gp',0,7,1],['ward',0,0,0],['drug',7,0,0],['gp',13,13,2],['thaw',13,0,0],
    ['audio',13,7,2],['hair',0,13,1],['dream',19,7,2]]
  for(let t=0;t<850&&!s.over;t++){
    while(plan.length){
      const [type,x,y,dir]=plan[0],def=H.rooms[type]
      const expand=x>=s.width
      if(s.cash<def[1]+H.roles[def[2]][1]+(expand?12000:0))break
      if(expand){H.pay(s,-12000,'购买地皮');s.width+=6}
      if(H.build(s,{type,x,y,dir}))break
      assert.equal(H.hire(s,def[2]),'')
      plan.shift()
    }
    run(s,1)
    if(s.offer)H.respond(s,true)
    if(s.fish)H.catchFish(s)
    if(s.level<3&&H.progress(s).every(([,v,target])=>v>=target)){
      s.level++
      H.pay(s,5000,'过关奖励')
    }
  }
  assert.equal(s.level,3)
  assert.ok(!s.over)
  assert.ok(s.rooms.every(r=>r.type==='lounge'||r.served>0))
  assert.ok(s.rescues>0)
})

test('负债超限会在结算时触发停业',()=>{
  const s=start()
  s.cash=-10000
  run(s,13)
  assert.ok(s.over)
  const time=s.t
  run(s,1)
  assert.equal(s.t,time)
})

test('治愈 50 人后才有分院挂牌，过期、放弃后均可再次选址',()=>{
  const s=start()
  s.cured=49;s.next=Infinity
  run(s,120)
  assert.ok(!s.listing)
  s.cured++
  run(s,30)
  const first=s.listing.id
  const copy=H.rebuild(JSON.parse(JSON.stringify(s)))
  assert.deepEqual(copy.listing,s.listing)
  run(s,90)
  assert.ok(!s.listing)
  assert.ok(H.buySite(s,first))
  run(s,110)
  assert.notEqual(s.listing.id,first)
  const rep=s.rep,cash=s.cash
  H.closeListing(s)
  assert.ok(!s.listing)
  assert.deepEqual([s.rep,s.cash],[rep,cash])
  run(s,106)
  assert.ok(s.listing)
})

test('旧存档可开分院，资金不足和重复购买不扣款，全部买完停止挂牌',()=>{
  const old=JSON.parse(JSON.stringify(start()))
  delete old.site;delete old.branches;delete old.activeSite
  const s=H.rebuild(old)
  s.cured=50
  run(s,30)
  const first=s.listing.id
  s.cash=10
  assert.match(H.buySite(s,first),/资金不足/)
  assert.equal(s.cash,10)
  assert.equal(s.branches.length,0)
  s.cash=120000
  for(let i=0;i<3;i++){
    const {id}=s.listing,cash=s.cash
    assert.equal(H.buySite(s,id),'')
    assert.ok(H.buySite(s,id))
    const branch=s.branches.at(-1)
    assert.equal(s.cash,cash-H.locations[id].cost)
    assert.equal(branch.width,H.locations[id].width)
    assert.equal(branch.rooms.length+branch.staff.length+branch.patients.length,0)
    run(s,106)
    assert.equal(branch.t,0)
  }
  assert.equal(new Set(H.sites(s).map(v=>v.site)).size,4)
  assert.ok(!s.listing)
})

test('总分院独立经营，读档后共用资金、声望与关卡，结算工资各一次',()=>{
  const s=start()
  s.cured=50;s.cash=80000
  run(s,30)
  const id=s.listing.id
  H.buySite(s,id)
  s.activeSite=id
  const a=start(s.branches[0])
  H.adjustPrice(a,'gp',20)
  assert.equal(H.rate(s,'gp'),100)
  run(s,5)
  const restored=H.rebuild(JSON.parse(JSON.stringify(s)))
  const b=restored.branches[0]
  assert.equal(restored.activeSite,id)
  assert.equal(H.rate(b,'gp'),120)
  assert.equal(H.check(b,{type:'plant',x:8,y:11}),'需要空地')
  const cash=restored.cash
  H.build(b,{type:'plant',x:1,y:1})
  assert.equal(restored.cash,cash-H.items.plant[1])
  assert.equal(restored.items.length,0)
  run(restored,8)
  assert.equal(b.ledger.filter(o=>o.what==='全院日薪').length,1)
  assert.equal(restored.ledger.filter(o=>o.what==='全院日薪').length,3)
  run(restored,60)
  assert.ok(restored.cured>50&&b.cured>0)
  assert.equal(b.rep,restored.rep)
  assert.equal(b.cash,restored.cash)
  b.level=2
  assert.equal(H.progress(restored)[0][1],b.cured+restored.cured)
  assert.equal(H.progress(restored)[1][1],1)
})

test('新分院的客流随试营业天数渐增，筹备时间不计入试营业',()=>{
  const hq=start()
  hq.cash=80000;hq.cured=50;hq.rep=100;hq.level=3
  run(hq,30)
  H.buySite(hq,hq.listing.id)
  const s=hq.branches[0]
  run(hq,20)
  assert.equal(H.trialDays(hq),0)
  assert.equal(H.trialDays(s),30)
  start(s)
  const initial=H.arrivalDelay(s)-H.arrivalDelay(hq)
  run(hq,15*H.day)
  const halfway=H.arrivalDelay(s)-H.arrivalDelay(hq)
  assert.ok(halfway>0&&halfway<initial)
  assert.ok(s.cured>0&&s.lost===0)
  run(hq,15*H.day+1)
  assert.equal(H.trialDays(s),0)
  assert.equal(H.arrivalDelay(s),H.arrivalDelay(hq))
})

test('前台单独招聘，五类人员按日结算，缺接待员不开业',()=>{
  const s=H.create()
  for(const [type,x,y,dir] of [['desk',8,11,0],['gp',1,6,1],['drug',10,5,0]])assert.equal(H.build(s,{type,x,y,dir}),'')
  for(const k of ['doctor','nurse','tech','scientist'])assert.equal(H.hire(s,k),'')
  assert.equal(s.staff.length,4)
  run(s,70)
  assert.equal(s.t,0)
  H.hire(s,'desk')
  assert.equal(H.payroll(s),433)
  run(s,13)
  assert.equal(s.ledger.find(l=>l.what==='全院日薪').n,-433)
})

test('筹备期解聘接待员后立即补岗，正在接诊时不能解聘',()=>{
  const s=start(),desk=s.rooms[0],first=H.worker(s,desk)
  H.hire(s,'desk')
  assert.equal(H.dismiss(s,first),'')
  assert.equal(H.setup(s),null)
  const replacement=H.worker(s,desk)
  assert.equal(replacement.mode,'work')
  run(s,5)
  assert.ok(H.dismiss(s,replacement))
  assert.equal(H.worker(s,desk),replacement)
})

test('建别处的设施不打断购物，拆除正在使用的机器不收费',()=>{
  for(const remove of [false,true]){
    const s=start()
    assert.equal(H.build(s,{type:'vendor',x:6,y:13}),'')
    run(s,8)
    const p=s.patients[0]
    assert.equal(p.mode,'shop')
    const time=p.time
    if(remove)assert.equal(H.demolish(s,s.items[0]),'')
    else{
      assert.equal(H.build(s,{type:'plant',x:0,y:0}),'')
      assert.equal(p.mode,'shop')
      assert.equal(p.time,time)
    }
    run(s,4)
    assert.equal(s.sales.vendor?.count||0,remove?0:1)
    assert.equal(p.target,'gp')
  }
})

test('撤掉途中患者要去的 CT 室，改用核磁或直接去专科',()=>{
  for(const fallback of ['drug','mri']){
    const s=start()
    H.build(s,{type:'ct',x:0,y:0,dir:0});H.hire(s,'tech')
    if(fallback==='mri'){
      H.build(s, {...clinic,type:'mri'});H.hire(s,'tech')
    }
    run(s,1)
    const p=s.patients[0]
    for(let i=0;i<600&&!(p.mode==='walk'&&p.target==='ct');i++)H.tick(s,.05)
    assert.equal(p.target,'ct')
    assert.equal(H.demolish(s,s.rooms[3]),'')
    assert.equal(p.target,fallback)
    run(s,55)
    assert.equal(p.mode,'gone')
    assert.ok(!s.sales.ct)
  }
})

test('摆放售货机和长椅后，购物有实收，座位不重叠，坐下恢复心情',()=>{
  const s=start()
  for(const [type,x,y,rev] of [['vendor',6,13],['snack',11,11],['bench',6,6,true],['bench',12,11,false]]){
    assert.equal(H.build(s,{type,x,y,rev}),'')
  }
  H.adjustPrice(s,'snack',10)
  let sitting=0,improved=false
  for(let i=0;i<2500;i++){
    const previous=new Map(s.patients.filter(p=>p.mode==='wait'&&p.seat).map(p=>[p.id,p.mood]))
    H.tick(s,.05)
    const chairs=s.patients.filter(p=>p.mode==='wait'&&p.seat)
    assert.equal(new Set(chairs.map(p=>p.seat.key)).size,chairs.length)
    if(chairs.some(p=>p.mood>previous.get(p.id)))improved=true
    sitting+=chairs.length
  }
  assert.ok(sitting>0&&improved)
  for(const type of ['snack','vendor']){
    assert.ok(s.sales[type].count>0)
    assert.equal(s.sales[type].total,s.items.find(m=>m.type===type).served*H.fee(s,type))
    assert.equal(s.sales[type].bonus,0)
  }
  assert.ok(s.sales.gp.bonus>0)
  assert.equal(s.cured,s.sales.drug.count)
})

test('声望提升同时提高诊费和客流，价格调整有上下限',()=>{
  const s=start()
  s.rep=0
  const slow=H.arrivalDelay(s)
  assert.equal(H.fee(s,'gp'),110)
  s.rep=100
  assert.equal(H.fee(s,'gp'),154)
  assert.ok(H.arrivalDelay(s)<slow)
  H.adjustPrice(s,'ct',1000)
  assert.equal(H.rate(s,'ct'),150)
  H.adjustPrice(s,'ct',-1000)
  assert.equal(H.rate(s,'ct'),70)
})

test('技师上岗后才做影像检查，泡泡头患者检查后进入气压诊室',()=>{
  const s=start()
  for(const [type,x,y,dir] of [['ct',0,0,0],['mri',13,0,0],['bubble',13,12,2]]){
    assert.equal(H.build(s,{type,x,y,dir}),'')
  }
  H.hire(s,'doctor')
  run(s,35)
  assert.ok(!s.sales.ct&&!s.sales.mri)
  H.hire(s,'tech');H.hire(s,'tech')
  let seen=false
  for(let i=0;i<3500;i++){
    H.tick(s,.05)
    if(s.patients.some(p=>p.scanned==='mri'&&p.mode==='treat'&&p.target==='bubble'))seen=true
  }
  assert.ok(seen&&s.sales.ct.count>0&&s.sales.mri.count>0&&s.sales.bubble.count>0)
  assert.equal(s.cured,s.sales.bubble.count+s.sales.drug.count)
})

test('只有研究员在岗才产出点数，研究成果不能重复购买',()=>{
  const s=start()
  H.build(s,{type:'lab',x:0,y:0,dir:0})
  run(s,10)
  assert.equal(s.points,0)
  H.hire(s,'scientist')
  run(s,60)
  assert.ok(s.points>=45)
  const before=s.points
  assert.equal(H.research(s,'service'),true)
  assert.equal(H.research(s,'service'),false)
  assert.equal(s.points,before-45)
  const copy=H.rebuild(JSON.parse(JSON.stringify(s)))
  assert.equal(copy.discoveries.service,true)
})

test('巡查时实际走访，合格发放一次奖金，整改扣声望',()=>{
  const s=start()
  run(s,75)
  assert.equal(s.inspector.role,'audit')
  run(s,50)
  assert.ok(s.lastAudit.bonus>0&&s.lastAudit.rep>0)
  assert.equal(s.ledger.filter(l=>l.what.includes('巡查奖金')).length,1)
  const bad=start()
  run(bad,1)
  bad.staff=[]
  const rep=bad.rep
  run(bad,125)
  assert.equal(bad.lastAudit.bonus,0)
  assert.ok(bad.rep<rep)
})
