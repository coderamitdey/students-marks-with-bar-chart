import axios from 'axios';
import './App.css'
import { Suspense } from 'react';
import MarksChart from './components/MarksChart/MarksChart';

const studentsMarks = axios.get('studentsMarks.json')

function App() {

  return (
    <>
    <h1>Student's Result</h1>

    <Suspense fallback={<span className='loading loading-spinner loading-lg'></span>}>
      <MarksChart studentsMarks={studentsMarks}></MarksChart>
    </Suspense>
    </>
  )
}

export default App
