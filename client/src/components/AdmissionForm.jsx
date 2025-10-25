import React, { useState } from 'react'
const empty = { fullName:'', dob:'', email:'', contact:'', grade:'' }
export default function AdmissionForm({ onAdd }){
  const [form,setForm]=useState(empty); const [error,setError]=useState('')
  const handle = (e)=> setForm(prev=>({...prev,[e.target.name]:e.target.value}))
  const validate = ()=>{ if(!form.fullName.trim()) return 'Full name required'; if(!form.email.includes('@')) return 'Valid email required'; if(!form.contact.trim()) return 'Contact required'; if(!form.grade.trim()) return 'Grade required'; return '' }
  const submit = async (e)=>{ e.preventDefault(); const v=validate(); if(v) return setError(v); try{ await onAdd(form); setForm(empty); setError('') }catch(err){ setError('Failed to submit') } }
  return (
    <form id="admission" onSubmit={submit} className="space-y-4">
      {error && <div className="text-red-600">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input name="fullName" value={form.fullName} onChange={handle} placeholder="Full Name" className="w-full border rounded-lg px-3 py-2" />
        <input name="dob" value={form.dob} onChange={handle} type="date" className="w-full border rounded-lg px-3 py-2" />
        <input name="email" value={form.email} onChange={handle} placeholder="Email" type="email" className="w-full border rounded-lg px-3 py-2 md:col-span-2" />
        <input name="contact" value={form.contact} onChange={handle} placeholder="Contact Number" className="w-full border rounded-lg px-3 py-2" />
        <select name="grade" value={form.grade} onChange={handle} className="w-full border rounded-lg px-3 py-2">
          <option value="">Select Grade</option><option>Pre-K</option><option>Kindergarten</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8</option>
        </select>
      </div>
      <div className="flex gap-3"><button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg">Submit</button><button type="button" className="border px-4 py-2 rounded-lg" onClick={()=>setForm(empty)}>Reset</button></div>
    </form>
  )
}