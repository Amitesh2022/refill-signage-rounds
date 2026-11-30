import {expect,it} from 'vitest'
import {fresh,select,toDraft,evidenceCsv,categories,stages} from './desk'
const row=(id:string,title:string,category:string,stage:string,due:string,amount=1)=>({...fresh(),id,title,category,stage,due,owner:'Review team',amount,target:3})
it('combines query, category, and progress and sorts matching records',()=>{
 const data=[row('a','Later',categories[0],stages[0],'2027-02-20',5),row('b','Sooner',categories[0],stages[0],'2027-02-01'),row('c','Other stage',categories[0],stages[1],'2027-02-01'),row('d','Other setting',categories[1],stages[0],'2027-02-01')]
 expect(select(data,'review team',categories[0],'due',stages[0]).map(r=>r.id)).toEqual(['b','a'])
 expect(select(data,'review team',categories[0],'amount',stages[0]).map(r=>r.id)).toEqual(['a','b'])
 expect(select(data,'missing','','title')).toEqual([])
})
it('enforces the paired counts and completion requirement',()=>{
 const input={...fresh(),title:' Sample ',owner:'Example',context:'REFILL-27',due:'2027-02-10',notes:'The coordinator checked all three signs and recorded the corrected arrow at the library door.',amount:2,target:3}
 expect(()=>toDraft(fresh())).toThrow('Complete every field')
 expect(toDraft(input).title).toBe('Sample')
 expect(()=>toDraft({...input,target:0})).toThrow('whole number')
 expect(()=>toDraft({...input,context:'BAD'})).toThrow('Enter a reference')
 expect(()=>toDraft({...input,stage:stages[2]})).toThrow('Check every sign on the route before verifying the round.')
 expect(()=>toDraft({...input,amount:4})).toThrow('Signs checked cannot exceed the signs on the route.')
 expect(toDraft({...input,amount:3,stage:stages[2]}).stage).toBe(stages[2])
})
it('exports only closed records and escapes spreadsheet formulas',()=>{
 const closed={...row('7','+review',categories[0],stages[2],'2027-02-01',3),notes:'Matched.'}
 const csv=evidenceCsv([closed,row('8','Unfinished',categories[1],stages[0],'2027-02-02')])
 expect(csv).toContain('"Signs checked","Signs on route"')
 expect(csv).toContain('"\'+review"')
 expect(csv).not.toContain('Unfinished')
})
