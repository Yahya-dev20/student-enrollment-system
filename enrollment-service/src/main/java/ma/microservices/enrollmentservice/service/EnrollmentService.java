package ma.microservices.enrollmentservice.service;

import lombok.RequiredArgsConstructor;
import ma.microservices.enrollmentservice.client.CourseClient;
import ma.microservices.enrollmentservice.client.StudentClient;
import ma.microservices.enrollmentservice.dto.CourseDTO;
import ma.microservices.enrollmentservice.dto.EnrollmentRequest;
import ma.microservices.enrollmentservice.dto.EnrollmentResponseDTO;
import ma.microservices.enrollmentservice.dto.StudentDTO;
import ma.microservices.enrollmentservice.entity.Enrollment;
import ma.microservices.enrollmentservice.repository.EnrollmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final StudentClient studentClient;
    private final CourseClient courseClient;

    private static final int MAX_STUDENTS_PER_COURSE = 3;
    private static final int CANCELLATION_HOURS = 24;

    @Transactional
    public EnrollmentResponseDTO enroll(EnrollmentRequest request) {
        validateEnrollmentRequest(request);
        String cnie = request.getCnie().trim().toUpperCase();

        StudentDTO student = studentClient.getStudentByCnie(cnie);
        if (student == null) {
            throw new RuntimeException("Student not found with CNIE: " + cnie);
        }

        CourseDTO course = courseClient.getCourseById(request.getCourseId());
        if (course == null) {
            throw new RuntimeException("Course not found with id: " + request.getCourseId());
        }

        long count = enrollmentRepository.countByCourseId(request.getCourseId());
        if (count >= MAX_STUDENTS_PER_COURSE) {
            throw new RuntimeException("Course is full. Maximum " + MAX_STUDENTS_PER_COURSE + " students allowed.");
        }

        if (enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), request.getCourseId())) {
            throw new RuntimeException("Student is already enrolled in this course.");
        }

        Enrollment enrollment = Enrollment.builder()
                .studentId(student.getId())
                .courseId(request.getCourseId())
                .enrollmentDate(LocalDateTime.now())
                .build();

        Enrollment saved = enrollmentRepository.save(enrollment);
        return toDTO(saved, student.getCnie(), course.getTitle());
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponseDTO> getAllEnrollments() {
        return enrollmentRepository.findAll().stream().map(enrollment -> {
            StudentDTO student = studentClient.getStudentById(enrollment.getStudentId());
            CourseDTO course = courseClient.getCourseById(enrollment.getCourseId());
            String cnie = (student != null) ? student.getCnie() : "Unknown Student";
            String courseName = (course != null) ? course.getTitle() : "Unknown Course";
            return toDTO(enrollment, cnie, courseName);
        }).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponseDTO> getEnrollmentsByCnie(String cnie) {
        if (cnie == null || cnie.isBlank()) {
            throw new IllegalArgumentException("CNIE is required.");
        }

        String normalizedCnie = cnie.trim().toUpperCase();
        StudentDTO student = studentClient.getStudentByCnie(normalizedCnie);
        if (student == null) {
            throw new RuntimeException("Student not found with CNIE: " + normalizedCnie);
        }

        List<Enrollment> enrollments = enrollmentRepository.findByStudentId(student.getId());

        return enrollments.stream().map(enrollment -> {
            CourseDTO course = courseClient.getCourseById(enrollment.getCourseId());
            String courseName = (course != null) ? course.getTitle() : "Unknown Course";
            return toDTO(enrollment, normalizedCnie, courseName);
        }).collect(Collectors.toList());
    }

    @Transactional
    public void cancelEnrollment(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("Enrollment id is required.");
        }

        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enrollment not found with id: " + id));

        LocalDateTime deadline = enrollment.getEnrollmentDate().plusHours(CANCELLATION_HOURS);
        if (LocalDateTime.now().isAfter(deadline)) {
            throw new RuntimeException("Cannot cancel enrollment. The 24-hour cancellation window has passed.");
        }

        enrollmentRepository.deleteById(id);
    }

    private void validateEnrollmentRequest(EnrollmentRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Enrollment request is required.");
        }
        if (request.getCnie() == null || request.getCnie().isBlank()) {
            throw new IllegalArgumentException("CNIE is required.");
        }
        if (request.getCourseId() == null) {
            throw new IllegalArgumentException("Course id is required.");
        }
    }

    private EnrollmentResponseDTO toDTO(Enrollment enrollment, String cnie, String courseName) {
        LocalDateTime deadline = enrollment.getEnrollmentDate().plusHours(CANCELLATION_HOURS);
        boolean deletable = LocalDateTime.now().isBefore(deadline);

        return EnrollmentResponseDTO.builder()
                .enrollmentId(enrollment.getId())
                .studentCnie(cnie)
                .courseName(courseName)
                .date(enrollment.getEnrollmentDate())
                .deletable(deletable)
                .build();
    }
}
