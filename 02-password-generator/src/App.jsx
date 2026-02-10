import { useState } from "react"
import "./App.css"

function App() {
  const [length, setLength] = useState("")
  const [password, setPassword] = useState("")

  const generatePassword = (len) => {
    const chars =
      "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let pass = ""

    for (let i = 0; i < len; i++) {
      const index = Math.floor(Math.random() * chars.length)
      pass += chars[index]
    }
    return pass
  }

  const handleClick = (e) => {
    e.preventDefault()

    if (length <= 0) {
      alert("You have to put a positive number")
    } else {
      setPassword(generatePassword(length))
    }
  }

  return (
    <div className="container">
      <div className="main-container">
        <h3 className="heading">Random Password Generator</h3>

        <div className="input">
          <input
            type="number"
            className="length"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <button className="btn" onClick={handleClick}>
            Click
          </button>
        </div>

        <p className="password">{password}</p>
      </div>
    </div>
  )
}

export default App