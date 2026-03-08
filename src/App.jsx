
import { About } from './components/about'
import { Home } from './components/home'
import { Navbar } from './components/navbar'
import './index.css'

function App() {
  

  return (
    <>
      <div className='p-2 md:px-[5%]'>
        <Navbar/>
        <Home/>
      </div>
      <About/>
    </>
  )
}

export default App
