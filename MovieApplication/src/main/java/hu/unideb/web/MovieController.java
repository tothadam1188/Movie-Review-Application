package hu.unideb.web;

import hu.unideb.model.Actor;
import hu.unideb.model.Genre;
import hu.unideb.model.Movie;
import lombok.NonNull;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

public interface MovieController {
    @GetMapping("/api/movie")
    ResponseEntity<List<Movie>> getAll();
    @GetMapping(
            path = "/api/movie/download",
            produces = "text/csv"
    )
    String download();

    @GetMapping("/api/movie/search")
    List<Movie> search(
            @NonNull @RequestParam Optional<Long> id,
            @NonNull @RequestParam Optional<String> title,
            @NonNull @RequestParam Optional<Genre> genre
    );

    @GetMapping("/api/movie/{id}")
    ResponseEntity<Movie> getOne(
            @NonNull @PathVariable Long id);

    @DeleteMapping("/api/movie/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    void deleteById(
            @NonNull @PathVariable Long id);

    @PostMapping("/api/movie")
    ResponseEntity<Movie> createOne(
            @NonNull @RequestBody Movie movie);

    @PutMapping("/api/movie/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    ResponseEntity<Movie> updateOne(
            @PathVariable Long id,
            @RequestBody Movie movie);

    @PostMapping("/api/movie/create")
    ResponseEntity<Movie> createOneWithId(
            @NonNull @RequestBody Movie movie);

    @GetMapping("/api/movie/{id}/actors")
    ResponseEntity<List<Actor>> getActorsByMovie(@PathVariable Long id);
}
