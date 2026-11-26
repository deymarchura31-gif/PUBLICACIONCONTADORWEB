import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Estado from './Estado.jsx'
import {BrowserRouter} from 'react-router-dom';


createRoot(document.getElementById('root')).render(
  <BrowserRouter>


  <Estado></Estado>
  </BrowserRouter>
  
  ,


)
