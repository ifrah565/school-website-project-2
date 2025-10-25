import React, { useState, useEffect } from 'react'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import AdmissionForm from './components/AdmissionForm'
import StudentsTable from './components/StudentsTable'
import Vision from './components/Vision'
import TeachersAdmin from './components/TeachersAdmin'
import { BASE_URL } from './apiConfig'

export default function App(){
  const [students, setStudents] = useState([])
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    Promise.all([fetch(`${BASE_URL}/api/students`).then(r=>r.json()), fetch(`${BASE_URL}/api/teachers`).then(r=>r.json())])
      .then(([s,t])=>{ setStudents(s); setTeachers(t); })
      .catch(e=>console.error(e))
      .finally(()=>setLoading(false))
  },[])

  const addStudent = async (student) => {
    const res = await fetch(`${BASE_URL}/api/students`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(student)})
    if(!res.ok) throw new Error('Create failed')
    const created = await res.json(); setStudents(prev=>[created,...prev]); return created
  }

  const updateStudent = async (id, updated) => {
    const res = await fetch(`${BASE_URL}/api/students/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(updated)})
    if(!res.ok) throw new Error('Update failed')
    const data = await res.json(); setStudents(prev=>prev.map(s=>s._id===id?data:s)); return data
  }

  const deleteStudent = async (id) => {
    const res = await fetch(`${BASE_URL}/api/students/${id}`,{method:'DELETE'}); if(!res.ok) throw new Error('Delete failed'); setStudents(prev=>prev.filter(s=>s._id!==id))
  }

  // teachers
  const addTeacher = async (teacher) => {
    const res = await fetch(`${BASE_URL}/api/teachers`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(teacher)})
    if(!res.ok) throw new Error('Create failed')
    const created = await res.json(); setTeachers(prev=>[created,...prev]); return created
  }
  const updateTeacher = async (id, updated) => {
    const res = await fetch(`${BASE_URL}/api/teachers/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(updated)})
    if(!res.ok) throw new Error('Update failed')
    const data = await res.json(); setTeachers(prev=>prev.map(t=>t._id===id?data:t)); return data
  }
  const deleteTeacher = async (id) => {
    const res = await fetch(`${BASE_URL}/api/teachers/${id}`,{method:'DELETE'}); if(!res.ok) throw new Error('Delete failed'); setTeachers(prev=>prev.filter(t=>t._id!==id))
  }

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-semibold mb-4">Admission Form</h2>
            <AdmissionForm onAdd={addStudent} />
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-semibold mb-4">Applied Candidates</h2>
            {loading ? <div>Loading...</div> :
              <StudentsTable students={students} onUpdate={updateStudent} onDelete={deleteStudent} />}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow p-6">
          <Vision />
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow p-6">
          <h2 className="text-2xl font-semibold mb-4">Faculty Management</h2>
          <TeachersAdmin teachers={teachers} onAdd={addTeacher} onUpdate={updateTeacher} onDelete={deleteTeacher} />
        </div>
      </main>

      <Footer />
    </div>
  )
}
