package hu.unideb.web;

import hu.unideb.model.Movie;
import hu.unideb.model.User;
import hu.unideb.repository.MovieRepository;
import hu.unideb.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@AllArgsConstructor
@Slf4j
public class UserControllerImpl implements UserController {

    private final UserRepository userRepository;
    private final MovieRepository movieRepository;

    @Override
    public ResponseEntity<User> getUser(String username) {
        return userRepository.findById(username)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Override
    public ResponseEntity<List<Movie>> getFavourites(String username) {

        return userRepository.findById(username)
                .map(user -> {
                    List<Movie> movies = user.getFavourites().stream()
                            .map(movieRepository::findById)
                            .filter(Optional::isPresent)
                            .map(Optional::get)
                            .toList();
                    return ResponseEntity.ok(movies);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @Override
    public ResponseEntity<List<Movie>> getWatched(String username) {
        return userRepository.findById(username)
                .map(user -> {
                    List<Movie> movies = user.getViewed().stream()
                            .map(movieRepository::findById)
                            .filter(Optional::isPresent)
                            .map(Optional::get)
                            .toList();
                    return ResponseEntity.ok(movies);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @Override
    @Transactional
    public ResponseEntity<?> toggleFavourite(String username, Long movieId) {

        User user = userRepository.findById(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getFavourites().contains(movieId)) {
            user.getFavourites().remove(movieId);
        } else {
            user.getFavourites().add(movieId);
        }

        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    @Override
    @Transactional
    public ResponseEntity<?> removeFavourite(String username, Long movieId) {

        User user = userRepository.findById(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.getFavourites().remove(movieId);
        userRepository.save(user);

        return ResponseEntity.ok().build();
    }

    @Override
    @Transactional
    public ResponseEntity<?> toggleWatched(String username, Long movieId) {

        User user = userRepository.findById(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (user.getViewed().contains(movieId)) {
            user.getViewed().remove(movieId);
        } else {
            user.getViewed().add(movieId);
        }

        userRepository.save(user);
        return ResponseEntity.ok().build();
    }

    @Override
    public ResponseEntity<?> removeWatched(String username, Long movieId) {

        User user = userRepository.findById(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.getViewed().remove(movieId);
        userRepository.save(user);

        return ResponseEntity.ok().build();
    }

    @Override
    public List<Map<String, Object>> favouriteStats() {
        return movieRepository.findFavouriteStats();
    }
}
