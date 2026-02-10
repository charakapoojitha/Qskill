import { useState } from "react"
import axios from "axios"
import { LoaderCircle } from "lucide-react"

function App() {
  const [textInput, setTextInput] = useState("")
  const[selectValue,setSelectValue]=useState("")
  const [result,setResult]=useState("")
  const [loading,setLoading]=useState(false)

  const handleTextTranslate=async()=>{
    setLoading(true)
    try{
      const options={
      method:'POST',
       url: 'https://google-translator9.p.rapidapi.com/v2',
       headers: {
         'x-rapidapi-key': '561b083febmshf5caf6fb9e43a33p19dad7jsn77278c47790f',
         'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
         'Content-Type': 'application/x-www-form-urlencoded'
     },
      data: new URLSearchParams({
        q:textInput,
        source:'en',
        target:selectValue,
        format:'text'
      })
    };
    const response=  await axios.request(options)
    setLoading(false)
    console.log(response.data?.data?.translations?.[0]?.translatedText)
    setResult(response.data?.data?.translations?.[0]?.translatedText)


    } catch(error){
      setLoading(false)
      console.error(error?.data)
      
    }
    
  }
  console.log(textInput)
  console.log(selectValue)
  return(
    <div className="h-screen w-screen bg-slate-200 flex items-center justify-center">
      <div className="flex items-center justify-center flex-col gap-y-10 text-3xl">
        <h1 className="text-3xl text-zinc-700 font-bold ">Text Translator</h1>
        <div className="flex items-center justify-center flex-col gap-y-5">
          <textarea name="input-text" className="bg-white h-32 w-[500px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2"  onChange={(e)=> setTextInput(e.target.value)}/>
          <textarea name="input-text" className="bg-white h-32 w-[500px] border border-slate-700 outline-none rounded-lg text-lg px-5 py-2" value={result} readOnly/>
        </div>
        <div>
          <label htmlFor="options">Converted Into: </label>
          <select name="value" className="bg-white px-2 py-1 rounded-lg border border-zinc-700 outline-none cursor-pointer" onChange={(e)=>setSelectValue(e.target.value)}>
            <option value="">Select</option>
            <option value="hi">Hindi</option>
            <option value="en">English</option>
            <option value="te">Telugu</option>
            <option value="fr">French</option>
          </select>
        </div>
        <button className="bg-slate-700 text-slate-100 mx-auto w-[500px] py-1 rounded-lg cursor-pointer flex items-center justify-center " onClick={handleTextTranslate}>
          {
           loading ? <LoaderCircle className="animate-spin"/> : "Translate "
          }
          </button>
      </div>
    </div>
  )
}
export default App