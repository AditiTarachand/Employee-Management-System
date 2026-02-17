import React, { useEffect, useState } from 'react';
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import {useNavigate, useParams} from 'react-router-dom'

const EmployeeComponent = () => {

    
    
 const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState(' ');
  const [email, setEmail] = useState(' ');

  
 const navigator= useNavigate();
 
  const {id}=useParams();
 
 useEffect(() =>{
   if(id){
    getEmployee(id).then((response) =>{
       setFirstName(response.data.firstName);
       setLastName(response.data.lastName);
       setEmail(response.data.email)
    }).catch(error =>{
        console.error("Error fetching employee: ", error);
        
    });
  }
   
  },  [id])
 
  // Handle input changes
  const handleFirstName=(e)=> {
    setFirstName(e.target.value);
  } 
  const handleLastName=(e)=> {
    setLastName(e.target.value);
  } 
  const handleEmail=(e)=> {
    setEmail(e.target.value);
  } 


  


  // Handle form submission
  const saveOrUpdateEmployee = (e) => {
    e.preventDefault();
    
    
      const employee = { firstName, lastName, email };
    
    // Log the employee object for demonstration
    console.log('New Employee Data:', employee);
    
    if(id){
      updateEmployee(id, employee).then((response) =>{
        console.log(response.data);
        navigator('/employees')
      }).catch(error =>{
        console.error(error);
        
      })

    }else{
           createEmployee(employee).then((response) =>{
       console.log(response.data);
       navigator('/employees')
    }).catch(error =>{
      console.error(error);
      
    })
    }
    
      setFirstName('');
      setLastName('');
      setEmail('');
    
    
  };

   function pageTitle(){
      if (id) {
        return  <h2 className='text-3xl font-extrabold text-white text-center'>Update Employee</h2>
        
      }else{
       return  <h2 className='text-3xl font-extrabold text-white text-center'>Add  Employee</h2>
      }
   }

  return (
    // Outer container for centering and background
    <div className='min-h-screen flex items-center justify-center bg-gray-50 p-4 sm:p-6'>
      <div className='w-full max-w-lg'>
        
        {/* Card equivalent for the form container */}
        <div className='bg-white shadow-2xl rounded-xl overflow-hidden transform transition duration-500 hover:scale-[1.01]'>
          
          {/* Header */}
          <div className='p-8 bg-indigo-600 rounded-t-xl'>
            {
              pageTitle()
            }
          </div>
          
         

          {/* Form Body */}
          <div className='p-8'>
            <form>
              
              {/* First Name Field */}
              <div className='mb-6'>
                <label className='block text-gray-700 text-sm font-semibold mb-2' >
                  First Name:
                </label>
                <input 
                  type="text" 
                  id='firstName'
                  placeholder='Enter Employee First Name' 
                  name='firstName' 
                  value={firstName} 
                  className={`shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150   
                    
               `}
                  onChange={handleFirstName} 
                  required
                />
            
        
              </div>

              {/* Last Name Field */}
              <div className='mb-6'>
                <label className='block text-gray-700 text-sm font-semibold mb-2' >
                  Last Name:
                </label>
                <input 
                  type="text" 
                  id='lastName'
                  placeholder="Employee Last Name"
                  name='lastName' 
                  value={lastName} 
                  className='shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150' 
                  onChange={handleLastName} 
                  required
                />
              </div>

              
              <div className='mb-8'>
                <label className='block text-gray-700 text-sm font-semibold mb-2'>
                  Email:
                </label>
                <input 
                  type="email" 
                  id='email'
                  placeholder='Enter Employee Email' 
                  name='email' 
                  value={email} 
                  className='shadow-sm appearance-none border border-gray-300 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150' 
                  onChange={handleEmail} 
                  required
                />
              </div>

              {/* Submit Button */}
              <button 
                 
                className='w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition duration-200 ease-in-out shadow-md hover:shadow-lg' onClick={saveOrUpdateEmployee}
              >
                Submit Employee
              </button>
              
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}

   

export default EmployeeComponent;
