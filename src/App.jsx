
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

function App() {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [timer, setTimer] = useState(10)
  const [counting, setCounting] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    let interval
    if (counting && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    } else if (timer === 0) {
      setShowConfirmation(false)
      setCounting(false)
      setTimer(10)
    }
    return () => clearInterval(interval)
  }, [counting, timer])

  const startConfirmation = () => {
    setShowConfirmation(true)
    setCounting(true)
  }

  const handleYes = () => {
    navigate('/data')
  }

  const handleNo = () => {
    setShowConfirmation(false)
    setCounting(false)
    setTimer(10)
  }

  return (
    <div className="container">
      {!showConfirmation ? (
        <button onClick={startConfirmation}>Fetch Data</button>
      ) : (
        <div>
          <h2>Are you sure you want to fetch the data?</h2>
          <div
            className={`timer ${timer > 5 ? 'green' : 'red'}`}
          >
            {timer}
          </div>
          <button onClick={handleYes}>Yes</button>
          <button onClick={handleNo}>No</button>
        </div>
      )}
    </div>
  )
}

export default App
