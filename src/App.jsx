import { useState } from 'react'

import './App.css'
import Text from './component/Text'

function App() {

  function addCss(){
    document.querySelector('h1').classList.add('text-red-500')
  }

  function removeCss(){
    document.querySelector('h1').classList.remove('text-red-500')
  }
  var [add, setAdd] = useState('')

  function addF(){
    if(add === 'text-4xl text-green-500'){
      setAdd('')
      return  
    }
    setAdd('text-4xl text-green-500')
  }



  return (
    <>
      <h1 className='text-4xl'>Hello everyone</h1>
      <button onClick={ addCss } className='bg-amber-500' >change css</button>
      <br />
      <br />
      <button onClick={ removeCss } className='bg-amber-900 text-amber-50'>remove css</button>


      <Text css={add} />

      <button onClick={ addF } className='bg-amber-500' >change css</button>


    </>
  )
}

export default App
