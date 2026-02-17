package com.aditiTarachand.springboot.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.aditiTarachand.springboot.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

}
