package ma.microservices.courseservice.service;

import lombok.RequiredArgsConstructor;
import ma.microservices.courseservice.entity.Course;
import ma.microservices.courseservice.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));
    }

    public Course saveCourse(Course course) {
        if (course.getTitle() == null || course.getTitle().isBlank()) {
            throw new IllegalArgumentException("Course title is required.");
        }
        if (course.getCredits() == null || course.getCredits() <= 0) {
            throw new IllegalArgumentException("Credits must be greater than zero.");
        }
        course.setTitle(course.getTitle().trim());
        if (course.getDescription() != null) {
            course.setDescription(course.getDescription().trim());
        }
        return courseRepository.save(course);
    }

    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }
}
