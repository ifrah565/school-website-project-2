import React, { useState } from 'react'
export default function StudentsTable({ students, onUpdate, onDelete }){
  const [editingId,setEditingId]=useState(null); const [edit,setEdit]=useState({})
  const startEdit=(s)=>{ setEditingId(s._id); setEdit(s) }
  const cancel=()=>{ setEditingId(null); setEdit({}) }
  const save= async (id)=>{ if(!edit.fullName||!edit.email||!edit.contact) return alert('Please fill required fields'); try{ await onUpdate(id, edit); cancel() }catch(e){ alert('Update failed') } }
  return (
    <div id="candidates" className="overflow-x-auto">
      {students.length===0 ? <div className="text-gray-500">No applicants yet.</div> : (
        <table className="w-full text-sm table-auto">
          <thead><tr className="text-left border-b"><th className="py-2">Name</th><th className="py-2">DOB</th><th className="py-2">Email</th><th className="py-2">Contact</th><th className="py-2">Grade</th><th className="py-2">Actions</th></tr></thead>
          <tbody>{students.map(s=>(
            <tr key={s._id} className="border-b"><td className="py-2">{editingId===s._id ? <input className="border rounded px-2 py-1" value={edit.fullName} onChange={e=>setEdit({...edit, fullName:e.target.value})} /> : s.fullName}</td>
            <td className="py-2">{editingId===s._id ? <input type="date" className="border rounded px-2 py-1" value={edit.dob||''} onChange={e=>setEdit({...edit, dob:e.target.value})} /> : s.dob}</td>
            <td className="py-2">{editingId===s._id ? <input className="border rounded px-2 py-1" value={edit.email} onChange={e=>setEdit({...edit, email:e.target.value})} /> : s.email}</td>
            <td className="py-2">{editingId===s._id ? <input className="border rounded px-2 py-1" value={edit.contact} onChange={e=>setEdit({...edit, contact:e.target.value})} /> : s.contact}</td>
            <td className="py-2">{editingId===s._id ? <input className="border rounded px-2 py-1" value={edit.grade} onChange={e=>setEdit({...edit, grade:e.target.value})} /> : s.grade}</td>
            <td className="py-2">{editingId===s._id ? <div className="flex gap-2"><button onClick={()=>save(s._id)} className="bg-indigo-600 text-white px-3 py-1 rounded">Save</button><button onClick={cancel} className="border px-3 py-1 rounded">Cancel</button></div> : <div className="flex gap-2"><button onClick={()=>startEdit(s)} className="border px-3 py-1 rounded">Edit</button><button onClick={async ()=>{ if(!confirm('Delete this applicant?')) return; try{ await onDelete(s._id) }catch(e){ alert('Delete failed') } }} className="text-red-600">Delete</button></div>}</td></tr>
          ))}</tbody>
        </table>
      )}
    </div>
  )
}