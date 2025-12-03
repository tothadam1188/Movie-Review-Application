package hu.unideb.web;

import hu.unideb.model.Movie;
import hu.unideb.model.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

public interface UserController {

    @GetMapping("/api/user/{username}")
    ResponseEntity<User> getUser(@PathVariable String username);

    @GetMapping("/api/user/{username}/favourites")
    ResponseEntity<List<Movie>> getFavourites(@PathVariable String username);

    @GetMapping("/api/user/{username}/watched")
    ResponseEntity<List<Movie>> getWatched(@PathVariable String username);

    @PostMapping("/api/user/{username}/favourites/{movieId}")
    ResponseEntity<?> toggleFavourite(
            @PathVariable String username,
            @PathVariable Long movieId
    );

    @DeleteMapping("/api/user/{username}/favourites/{movieId}")
    ResponseEntity<?> removeFavourite(
            @PathVariable String username,
            @PathVariable Long movieId
    );

    @PostMapping("/api/user/{username}/watched/{movieId}")
    ResponseEntity<?> toggleWatched(
            @PathVariable String username,
            @PathVariable Long movieId
    );

    @DeleteMapping("/api/user/{username}/watched/{movieId}")
    ResponseEntity<?> removeWatched(
            @PathVariable String username,
            @PathVariable Long movieId
    );

    @GetMapping("/api/favourites/stats")
    public List<Map<String, Object>> favouriteStats();

}
