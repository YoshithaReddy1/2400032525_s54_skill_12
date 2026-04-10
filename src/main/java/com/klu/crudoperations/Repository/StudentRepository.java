package com.klu.crudoperations.Repository;


	import org.springframework.data.jpa.repository.JpaRepository;

import com.klu.crudoperations.entity.Student;

	public interface StudentRepository extends JpaRepository<Student, Long> {
	}

