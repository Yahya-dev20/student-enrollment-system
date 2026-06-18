package ma.microservices.studentservice.service;

import lombok.RequiredArgsConstructor;
import ma.microservices.studentservice.entity.Student;
import ma.microservices.studentservice.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentService {

    private final StudentRepository studentRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }

    public Student getStudentByCnie(String cnie) {
        return studentRepository.findByCnie(cnie)
                .orElseThrow(() -> new RuntimeException("Student not found with CNIE: " + cnie));
    }

    public Student saveStudent(Student student) {
        if (student.getCnie() == null || student.getCnie().isBlank()) {
            throw new IllegalArgumentException("CNIE is required.");
        }
        if (student.getFirstName() == null || student.getFirstName().isBlank()) {
            throw new IllegalArgumentException("First name is required.");
        }
        if (student.getLastName() == null || student.getLastName().isBlank()) {
            throw new IllegalArgumentException("Last name is required.");
        }
        if (student.getEmail() == null || student.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required.");
        }
        student.setCnie(student.getCnie().trim().toUpperCase());
        student.setFirstName(student.getFirstName().trim());
        student.setLastName(student.getLastName().trim());
        student.setEmail(student.getEmail().trim());
        return studentRepository.save(student);
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }
}
