import {test} from 'node:test'
import assert from 'node:assert/strict'
import {costruisciCorpo, inviaAlGestionale} from './richiesteGestionale.ts'
import {periodiDelleNotti,selezioneNottiValida,nottiDelPeriodo} from './nottiRichieste.ts'
const notti=['2027-09-23','2027-09-25','2027-09-26']
const corpo=costruisciCorpo({firstName:'Ospite',lastName:'Prova',phone:'3330000000',numGuests:1,checkIn:'2027-09-23',checkOut:'2027-09-27',selectedNights:notti})
test('payload e periodi conservano esattamente le notti, senza riempire il 24',()=>{
  assert.deepEqual(corpo.notti_richieste,notti)
  assert.deepEqual(periodiDelleNotti(notti).flatMap(p=>nottiDelPeriodo(p.arrivo,p.partenza)),notti)
  assert.equal(selezioneNottiValida([],corpo.arrivo,corpo.partenza),false)
  assert.equal(selezioneNottiValida([...notti].reverse(),corpo.arrivo,corpo.partenza),false)
  assert.equal(selezioneNottiValida(['2027-09-27'],corpo.arrivo,corpo.partenza),false)
})
test('una vecchia versione del gestionale non riceve un intervallo che perderebbe la selezione',async()=>{
  const metodi:string[]=[]
  const esito=await inviaAlGestionale(corpo,{segreto:'finto',fetchFn:async(_u,i)=>{metodi.push(i.method!);return {status:405,json:async()=>({})}}})
  assert.equal(esito.tipo,'ripiego');assert.deepEqual(metodi,['GET'])
})
test('versione compatibile: una sola POST con tutte e solo le notti dopo verifica capacità',async()=>{
  const metodi:string[]=[]
  const esito=await inviaAlGestionale(corpo,{segreto:'finto',fetchFn:async(_u,i)=>{
    metodi.push(i.method!)
    if(i.method==='GET')return {status:200,json:async()=>({nottiRichieste:true})}
    assert.deepEqual(JSON.parse(String(i.body)).notti_richieste,notti)
    return {status:201,json:async()=>({id:'prova'})}
  }})
  assert.equal(esito.tipo,'successo');assert.deepEqual(metodi,['GET','POST'])
})
