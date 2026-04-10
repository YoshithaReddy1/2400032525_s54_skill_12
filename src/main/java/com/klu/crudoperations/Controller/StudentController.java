package com.klu.crudoperations.Controller;

	import org.springframework.web.bind.annotation.*;

import com.klu.crudoperations.Service.StudentService;
import com.klu.crudoperations.entity.Student;

import java.util.List;

	@RestController
	@CrossOrigin("*")
	@RequestMapping("/students")
	public class StudentController {

	    private final StudentService service;

	    public StudentController(StudentService service) {
	        this.service = service;
	    }

	    @GetMapping
	    public List<Student> getAll() {
	        return service.getAll();
	    }

	    @PostMapping
	    public Student add(@RequestBody Student s) {
	        return service.save(s);
	    }

	    @PutMapping("/{id}")
	    public Student update(@PathVariable Long id, @RequestBody Student s) {
	        return service.update(id, s);
	    }

	    @DeleteMapping("/{id}")
	    public String delete(@PathVariable Long id) {
	        service.delete(id);
	        return "Deleted";
	    }
	}

