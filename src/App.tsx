 
import Header from './components/Header';
import Rows from './components/Rows'; 

function App() {
 


  return (
    <main 
      className='min-h-screen bg-neutral-950'>
      <Header />
      <div className="flex justify-center items-center ">
        <Rows />
      </div>
    </main>
  )
}

export default App
