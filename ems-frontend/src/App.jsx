import React from 'react';

import ListEmployeeComponent from './components/ListEmployeeComponent';
import HeaderComponent from './components/HeaderComponent';
import Footer from './components/Footer';
import {Routes, Route} from 'react-router-dom';
import EmployeeComponent from './components/EmployeeComponent';



const App = () => {
  return (
    <>
    <HeaderComponent/>
 
     <Routes>
       {/* http://localhost:3000 */}    
      <Route path='/' element={<ListEmployeeComponent/>} />

       {/* http://localhost:3000/employees */}
      <Route path='/employees' element={<ListEmployeeComponent/>}/>

 {/* http://localhost:3000/add-employee*/}
      <Route path='/add-employee' element={<EmployeeComponent/>}/> 

       {/* http://localhost:3000/edit-employee/id*/}
       <Route path='/edit-employee/:id' element={<EmployeeComponent/>}/>
      
     </Routes>
      <Footer/>
      
   </>
  );
}

export default App;
