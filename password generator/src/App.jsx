import {useEffect ,useState,useCallback } from 'react'
import './App.css'

function PasswordGenerator() {

  const [Password , setPassword] = useState("")
  const [length ,setLength] = useState(10);
  const [numberChanged ,setnumberChanged] = useState(false)
  const [charChanged ,setcharChanged] = useState(false)

  const generatepassword = useCallback(()=>{

    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numberChanged)
      str+="0123456789"
    if(charChanged)
      str+="+-_)(*^%$#@~`'{}";
  let pass =""

  for(let i=0; i<length;i++){
    pass+=str[Math.floor(Math.random()*str.length)]
  }

  setPassword(pass);
  },[length,numberChanged,charChanged]) // This three are the changes tab ye function again call hoga.
  
  useEffect(()=>{
    generatepassword();
  },[generatepassword])

  return (
    <>
   <h1>{Password}</h1>
    <div className = "second">
      <input type = "range" min ={5} max={50} value={length} onChange={(e)=>setLength(e.target.value)}></input>
      <label>Length:{length}</label>

      <input type = "checkbox" defaultChecked={numberChanged} onClick={()=>setnumberChanged(!numberChanged)}></input>
      <label>Number</label>

      <input type = "checkbox"  defaultChecked={charChanged} onChange={() =>setcharChanged(!charChanged)}></input>
      <label>Character</label>
    </div>
    </>
  )
}
export default PasswordGenerator