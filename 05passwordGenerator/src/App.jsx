import { useState, useCallback, useEffect, useRef } from 'react'



function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
      
    }

    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  return (
    
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-700 via-gray-900 to-black p-4">
      <div className="w-full max-w-md mx-auto shadow-2xl rounded-xl p-6 bg-gray-800 text-white border border-gray-700">
        <h1 className='text-white text-4xl font-extrabold text-center mb-6 drop-shadow-lg'>Password Generator</h1>
    <div className="flex shadow-lg rounded-lg overflow-hidden mb-5">
        <input
            type="text"
            value={password}
            className="outline-none w-full py-3 px-4 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
            placeholder="Your Secure Password"
            readOnly
            ref={passwordRef}
        />
        <button
        onClick={copyPasswordToClipboard}
        className='outline-none bg-blue-600 text-white px-5 py-3 shrink-0 hover:bg-blue-700 transition-colors duration-200 active:scale-95'
        >Copy</button>
        
    </div>
    <div className='flex flex-col sm:flex-row sm:items-center justify-between text-sm gap-4 mt-4'>
      <div className='flex items-center gap-x-2'>
        <input 
        type="range"
        min={6}
        max={100}
        value={length}
         className='cursor-pointer w-full accent-blue-500'
         onChange={(e) => {setLength(e.target.value)}}
          />
          <label className="text-lg font-medium text-gray-300">Length: <span className="text-blue-400">{length}</span></label>
      </div>
      <div className="flex items-center gap-x-2">
      <input
          type="checkbox"
          defaultChecked={numberAllowed}
          id="numberInput"
          onChange={() => {
              setNumberAllowed((prev) => !prev);
          }}
          className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
      />
      <label htmlFor="numberInput" className="text-lg font-medium text-gray-300">Numbers</label>
      </div>
      <div className="flex items-center gap-x-2">
          <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                  setCharAllowed((prev) => !prev )
              }}
              className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
          />
          <label htmlFor="characterInput" className="text-lg font-medium text-gray-300">Characters</label>
      </div>
    </div>
  </div>
</div>
    
  )
}

export default App
