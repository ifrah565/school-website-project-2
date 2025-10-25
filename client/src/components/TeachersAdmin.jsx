import React, { useState } from 'react'
export default function TeachersAdmin({ teachers, onAdd, onUpdate, onDelete }){
  const [form,setForm]=useState({ fullName:'', subjects:'', bio:'', imageUrl:'' })
  const [editingId,setEditingId]=useState(null); const [edit,setEdit]=useState({})
  const handle = (e) => setForm(prev=>({...prev,[e.target.name]:e.target.value}))
  const submit = async (e) => { e.preventDefault(); try{ await onAdd(form); setForm({ fullName:'', subjects:'', bio:'', imageUrl:'' }) }catch(e){ alert('Create failed') } }
  const startEdit = (t) => { setEditingId(t._id); setEdit(t) }
  const save = async (id) => { try{ await onUpdate(id, edit); setEditingId(null); setEdit({}) }catch(e){ alert('Update failed') } }
  return (
    <div>
      <form onSubmit={submit} className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input name="fullName" value={form.fullName} onChange={handle} placeholder="Full name" className="border rounded px-2 py-1" />
        <input name="subjects" value={form.subjects} onChange={handle} placeholder="Subjects (comma separated)" className="border rounded px-2 py-1" />
        <input name="bio" value={form.bio} onChange={handle} placeholder="Short bio" className="border rounded px-2 py-1" />
        <input name="imageUrl" value={form.imageUrl} onChange={handle} placeholder="Image URL (optional)" className="border rounded px-2 py-1 md:col-span-2" />
        <div><button className="bg-indigo-600 text-white px-4 py-2 rounded">Add Teacher</button></div>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-sm table-auto">
          <thead><tr className="text-left border-b"><th className="py-2">Name</th><th className="py-2">Subjects</th><th className="py-2">Bio</th><th className="py-2">Actions</th></tr></thead>
          <tbody>{teachers.map(t=>(
            <tr key={t._id} className="border-b"><td className="py-2">{editingId===t._id ? <input className="border rounded px-2 py-1" value={edit.fullName} onChange={e=>setEdit({...edit, fullName:e.target.value})} /> : t.fullName}</td>
              <td className="py-2">{editingId===t._id ? <input className="border rounded px-2 py-1" value={edit.subjects} onChange={e=>setEdit({...edit, subjects:e.target.value})} /> : t.subjects}</td>
              <td className="py-2">{editingId===t._id ? <input className="border rounded px-2 py-1" value={edit.bio} onChange={e=>setEdit({...edit, bio:e.target.value})} /> : t.bio}</td>
              <td className="py-2">{editingId===t._id ? <div className="flex gap-2"><button onClick={()=>save(t._id)} className="bg-indigo-600 text-white px-3 py-1 rounded">Save</button><button onClick={()=>{ setEditingId(null); setEdit({}) }} className="border px-3 py-1 rounded">Cancel</button></div> : <div className="flex gap-2"><button onClick={()=>startEdit(t)} className="border px-3 py-1 rounded">Edit</button><button onClick={async ()=>{ if(!confirm('Delete this teacher?')) return; try{ await onDelete(t._id) }catch(e){ alert('Delete failed') } }} className="text-red-600">Delete</button></div>}</td></tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  )
}