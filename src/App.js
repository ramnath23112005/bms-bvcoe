import './App.css';
import './responsive.css';
import Layout from './Layout';
import Home from './pages/Home';
import Bloom from './components/Bloom';
import Supportgroup from './components/Supportgroup';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <Routes >
        
      <Route  path="/" element={<Layout />}>

      <Route  index element={<Home />} />
      
      <Route path="bloom" element={<Bloom />} />

      {/* <Route path="support" element={<Support />} />  */}
      <Route path="supportgroup" element={< Supportgroup/>} /> 

      {/* <Route path="bloom" element={<Bloom />} /> */}
    
     </Route>
    {/* <Route exact path='/' element={<Home/>} /> */}
  </Routes> 
  );
}

export default App;
