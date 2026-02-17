import { useEffect, useState } from "react";
import { deleteEmployee, listEmployees } from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {
  
  const [employees, setEmployees] = useState([]);
   const navigator= useNavigate(); 


  useEffect(() => {
    getAllEmployees();
  }, []);

  function getAllEmployees(){
    listEmployees().then((response) => {
       setEmployees(response.data);
    }).catch(Error=>{
      console.error(Error);
    })
  }

  function addNewEmployee(){
      navigator('/add-employee')
  }

  function updateEmployee(id){
    navigator(`/edit-employee/${id}`)
  }

  function removeEmployee(id){
    console.log(id);

    deleteEmployee(id).then((response) =>{
     getAllEmployees();

    }).catch(error =>{
      console.error(error);
      
    })
  }

  return (
    // Outer Container
    <div className="p-4 sm:p-8 bg-gray-100 min-h-screen">
      
        
      
      {/* Table Wrapper: Centers and styles the box */}
      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg overflow-hidden border-collapse">
        
        <h2 className="text-2xl font-bold p-6 text-gray-800 border-b border-gray-200 text-center">
            List of Employees
        </h2>


        <button className="bg-blue-700 text-white  mt-5 mb-5  rounded" onClick={addNewEmployee}>Add Employee</button>
        {/* Responsive Scroll Container */}
        <div className="overflow-x-auto">
          
          <table className="min-w-full divide-y divide-gray-200 ">
            
            {/* Table Header */}
            <thead className="bg-gray-50 border-collapse border-2">
              <tr>
                {/* Standard Headers */}
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employee Id
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  First Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email Id
                </th>
                {/* New Actions Header */}
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            
            {/* Table Body */}
            <tbody className="bg-white divide-y divide-gray-200">
              {employees.map(employee => (
                // Striped Rows and Hover Effect
                <tr 
                  key={employee.id} 
                  className="hover:bg-indigo-50 even:bg-white odd:bg-gray-50 "
                >
                  {/* Data Cells */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {employee.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {employee.firstName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {employee.lastName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {employee.email}
                  </td>
                  
                  {/* Actions Column Cell */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => updateEmployee(employee.id)}
                        className="text-indigo-600 hover:text-indigo-900 transition duration-150 ease-in-out"
                      >
                        Edit
                      </button> 

                      <button 
                        onClick={() =>{ removeEmployee(employee.id)}}
                        className="text-red-600 hover:text-red-900 transition duration-150 ease-in-out ml-2"
                      >
                        Delete
                      </button> 
                    </div>
                   </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ListEmployeeComponent;