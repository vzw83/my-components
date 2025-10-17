
import './App.css'
import {Button, ButtonR} from "./components/buttotVariantCustom/button.tsx";

function App() {


  return (
    <div style={{ display: 'flex', flexDirection: 'column' , gap: '10px' }}>

      <Button disabled={true} variant={"secondary"}>ButtonR</Button>
    </div>
  )
}

export default App
