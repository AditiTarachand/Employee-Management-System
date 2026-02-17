package com.aditiTarachand.springboot.service.impl;

import java.util.List;
import java.util.stream.Collector;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.aditiTarachand.springboot.dto.EmployeeDto;
import com.aditiTarachand.springboot.entity.Employee;
import com.aditiTarachand.springboot.exception.ResourceNotFoundException;
import com.aditiTarachand.springboot.mapper.EmployeeMapper;
import com.aditiTarachand.springboot.repository.EmployeeRepository;
import com.aditiTarachand.springboot.service.EmployeeService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class EmployeeServiceImpl implements EmployeeService{
   
	@Autowired
	 EmployeeRepository employeeRepository;
	
	@Override
   public EmployeeDto createEmployee(EmployeeDto employeeDto) {
	   Employee employee= EmployeeMapper.mapToEmployee(employeeDto);
		Employee savedEmployee= employeeRepository.save(employee);
		
		return EmployeeMapper.mapToEmployeeDto(savedEmployee);
   }

	@Override
	public EmployeeDto getEmployeeById(Long employeeId) {
		
	Employee employee=	employeeRepository.findById(employeeId)
		.orElseThrow(()-> new ResourceNotFoundException("Employee is not exist with given id:" + employeeId));
		return EmployeeMapper.mapToEmployeeDto(employee);
	}

	@Override
	public List<EmployeeDto> getAllEmployees() {
		
      List<Employee> employees=employeeRepository.findAll();
		return employees.stream().map((employee)-> EmployeeMapper.mapToEmployeeDto(employee))
				.collect(Collectors.toList());
	}

	@Override
	public EmployeeDto updateEmployee(Long employeeId, EmployeeDto updatedEmployee) {
		
	Employee employee=	employeeRepository.findById(employeeId).orElseThrow(() -> new ResourceNotFoundException("Employee is not Existes with given id: "+ employeeId));
	 employee.setFirstName(updatedEmployee.getFirstName());
	 employee.setLastName(updatedEmployee.getLastName());
	 employee.setEmail(updatedEmployee.getEmail());
	 
	Employee updatedEmployeeObj= employeeRepository.save(employee);
	  return EmployeeMapper.mapToEmployeeDto(updatedEmployeeObj);
	}

	@Override
	public void deleteEmployee(Long employeeId) {
		Employee employee=	employeeRepository.findById(employeeId).orElseThrow(() -> new ResourceNotFoundException("Employee is not Existes with given id: "+ employeeId));

		employeeRepository.deleteById(employeeId);
		
	}
	
}
