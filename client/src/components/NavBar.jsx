import React from 'react'
export default function NavBar(){ return (
  <header className="bg-white shadow">
    <div className="container mx-auto px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">S</div>
        <div><h1 className="font-bold">Sunrise School</h1><p className="text-sm text-gray-500">MERN Internship</p></div>
      </div>
      <nav className="hidden md:flex gap-4 text-sm"><a href="#admission" className="hover:underline">Admission</a><a href="#candidates" className="hover:underline">Candidates</a><a href="#vision" className="hover:underline">Vision</a></nav>
    </div>
  </header>
)}