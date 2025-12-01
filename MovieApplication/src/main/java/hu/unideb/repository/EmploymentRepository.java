package hu.unideb.repository;

import hu.unideb.model.Employment;
import jakarta.transaction.Transactional;
import lombok.NonNull;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface EmploymentRepository extends CrudRepository<Employment, Long> {
    List<Employment> findAll();
    List<Employment> findByMovieId(Long movieId);
    @Transactional
    @Modifying
    void deleteByMovieId(Long movieId);
    @Transactional
    @Modifying
    void deleteByActorId(Long actorId);
}
