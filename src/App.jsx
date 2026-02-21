import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StatusPanel from "./components/StatusPanel"
import logo from "./assets/ProductivIQ_Logo.png"

function App() {
  const [count, setCount] = useState(0)

  return (
<>
<div style={{
  display: "flex",
  alignItems: "center",
  padding: "12px 24px",
  borderBottom: "1px solid #eee",
  marginBottom: 24
}}>
  <img src={logo} alt="ProductivIQ logo" style={{ width: 140 }} />
</div>

<StatusPanel />
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
