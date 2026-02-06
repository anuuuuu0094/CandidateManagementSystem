import { useState } from 'react'
import './App.css'
import CandidateForm from './pages/candidateForm'
import CandidateList from './pages/candidateList'

function App() {

  return (
    <>
     <CandidateForm/>
     <CandidateList/>
    </>
  )
}

export default App
