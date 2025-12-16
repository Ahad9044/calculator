import React, { useState } from 'react'

const App = () => {
  const [values, setValues] = useState("")
  const [output, setOutput] = useState("")
  const handleClick = (e) => {
    setValues(values.concat(e.target.value))
  }

  const evaluate = () => {
    if(values.length == 0) {
      setOutput("Error")
      return 
    }
    setOutput(eval(values))
  }

  const handleClear = () => {
    setValues("")
    setOutput("")
  }
  return (
    <div>
      <div>
        <h1 className='text-2xl font-bold m-6'>Calculator</h1>
        <div className='w-76'>
          <input
            type="text"
            value={values}
            placeholder='0'
            className='ml-10 mt-10 border w-60 p-2' />
          <div className='ml-15 mt-5'>
            {output}
          </div>
        </div>
        <div>
          <button value={7} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200'> 7 </button>
          <button value={8} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 8</button>
          <button value={9} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 9</button>
          <button value="+" onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > +</button>
          <br />

          <button value={4} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 4</button>
          <button value={5} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 5</button>
          <button value={6} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 6</button>
          <button value="-" onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > -</button>
          <br />
          <button value={1} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 1</button>
          <button value={2} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 2</button>
          <button value={3} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 3</button>
          <button value="*" onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > *</button>
          <br />
          <button value="C" onClick={handleClear} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > C</button>
          <button value={0} onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > 0</button>
          <button value="=" onClick={evaluate} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > =</button>
          <button value="/" onClick={handleClick} className='m-5 text-2xl w-10 h-10 border rounded-lg bg-gray-200' > /</button>
        </div>
      </div>
    </div>
  )
}

export default App
