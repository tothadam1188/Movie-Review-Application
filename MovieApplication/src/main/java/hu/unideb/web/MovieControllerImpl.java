package hu.unideb.web;

import hu.unideb.model.Actor;
import hu.unideb.model.Genre;
import hu.unideb.model.Movie;
import hu.unideb.repository.ActorRepository;
import hu.unideb.repository.EmploymentRepository;
import hu.unideb.repository.MovieRepository;
import hu.unideb.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import lombok.NonNull;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@AllArgsConstructor
@Slf4j
public class MovieControllerImpl implements MovieController {

    private final MovieRepository movieRepository;
    private final EmploymentRepository employmentRepository;
    private final ActorRepository actorRepository;
    private final UserRepository userRepository;

    @Override
    public ResponseEntity<List<Movie>> getAll() {
        return ResponseEntity.ok(movieRepository.findAll());
    }

    @Override
    public ResponseEntity<Movie> getOne(@NonNull final Long id) {
        return movieRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Override
    @Transactional
    public void deleteById(@NonNull Long id) {
        Movie movie = movieRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        userRepository.findAll().forEach(user -> {
            if (user.getFavourites().remove(id)) userRepository.save(user);
            if (user.getViewed().remove(id)) userRepository.save(user);
        });

        employmentRepository.deleteByMovieId(id);
        movieRepository.delete(movie);
    }

    @Override
    public ResponseEntity<Movie> createOne(@NonNull Movie movie) {
        return ResponseEntity.ok(movieRepository.save(movie));
    }

    @Override
    public ResponseEntity<Movie> updateOne(
            @PathVariable Long id,
            @RequestBody Movie movie) {

        movie.setId(id);
        movie.setUpdatedAt(OffsetDateTime.now());
        return ResponseEntity.ok(movieRepository.save(movie));
    }

    @Override
    public ResponseEntity<Movie> createOneWithId(@NonNull Movie movie) {
        if (movieRepository.existsById(movie.getId())) return ResponseEntity.badRequest().build();
        movie.setCreatedAt(OffsetDateTime.now());
        movie.setUpdatedAt(OffsetDateTime.now());
        return ResponseEntity.ok(movieRepository.save(movie));
    }


    @Override
    public String download() {
        return movieRepository.findAll()
                .stream()
                .map(s -> s.getId() + ";" + s.getTitle() + ";" + s.getGenre())
                .collect(java.util.stream.Collectors.joining("\n"));
    }

    @Override
    public List<Movie> search(
            @NonNull Optional<Long> id,
            @NonNull Optional<String> title,
            @NonNull Optional<Genre> genre) {

        log.info("{} {} {}", id, title, genre);

        return movieRepository.findAll()
                .stream()
                .filter(movie -> id.map(p -> p.equals(movie.getId())).orElse(true))
                .filter(movie -> title.map(s -> movie.getTitle().contains(s)).orElse(true))
                .filter(movie -> genre.map(s -> movie.getGenre().equals(s)).orElse(true))
                .toList();
    }

    @Override
    public ResponseEntity<List<Actor>> getActorsByMovie(Long id) {

        return movieRepository.findById(id)
                .map(movie -> {
                    List<Actor> actors = employmentRepository.findByMovieId(id)
                            .stream()
                            .map(emp -> actorRepository.findById(emp.getActorId()))
                            .filter(Optional::isPresent)
                            .map(Optional::get)
                            .toList();

                    return ResponseEntity.ok(actors);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}