import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
import Box from "./components/Box";

function App() {

  const colors=["red", 'blue', 'yellow', 'green','lightcoral']
  const [selectedColor, setselectedColor]=useState('transparent')
  
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-2">
      <h1 className="text-3xl">Color Switchers</h1>
      <div>
        {
          colors.map((items)=>(
            <Button key={items} color={items} setselectedColor={setselectedColor}>{items}</Button>
          ))
        }
      </div>
      <Box color={selectedColor}/>
    </div>
  )
}

export default App;
