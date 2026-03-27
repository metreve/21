import './index.css'
import TopBar from './assets/images/Topbar.png'
import DeveloperList from './assets/components/__organisms/DeveloperList'

function App() {


  return (
    <>
    <div className='container w-full h-full flex flex-col gap-2.5'>
      <img src={TopBar} alt="Top Bar" />

      <DeveloperList />
    </div>
    </>
  )
}

export default App
