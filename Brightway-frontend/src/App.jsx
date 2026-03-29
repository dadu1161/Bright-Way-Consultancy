
import './App.css'
import { RouterProvider } from 'react-router-dom'
import routes from './routes/index'
function App() {

  return (
    <div className='max-w-[100vw]'>
   
    <RouterProvider router={routes} />
    </div>
  )
}

export default App
