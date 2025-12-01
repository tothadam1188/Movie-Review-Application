package hu.unideb.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import hu.unideb.config.TmdbConfig;
import hu.unideb.model.Actor;
import hu.unideb.model.Employment;
import hu.unideb.model.Genre;
import hu.unideb.model.Movie;
import hu.unideb.repository.ActorRepository;
import hu.unideb.repository.EmploymentRepository;
import hu.unideb.repository.MovieRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.net.URI;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.HashSet;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Slf4j
public class TmdbSyncService {

    private final TmdbConfig tmdbConfig;
    private final MovieRepository movieRepo;
    private final EmploymentRepository employmentRepo;
    private final ActorRepository actorRepo;

    private final HttpClient http = HttpClient.newHttpClient();
    private final ObjectMapper mapper = new ObjectMapper();

    public void sync() {
        syncMovies();
        syncCreditsForMovies();
        syncActorsFromEmployment();
    }

    private void syncMovies() {
        try {
            int totalPagesToFetch = 3;
            OffsetDateTime now = OffsetDateTime.now();

            for (int page = 1; page <= totalPagesToFetch; page++) {

                String url = tmdbConfig.baseUrl("/movie/popular") + "&page=" + page;

                HttpRequest request = HttpRequest.newBuilder()
                        .uri(URI.create(url))
                        .header("accept", "application/json")
                        .GET()
                        .build();

                HttpResponse<String> response =
                        http.send(request, HttpResponse.BodyHandlers.ofString());

                JsonNode json = mapper.readTree(response.body());
                JsonNode results = json.get("results");

                if (results == null || !results.isArray()) {
                    log.warn("No results on page {}", page);
                    continue;
                }

                for (JsonNode movieNode : results) {

                    long id = movieNode.get("id").asLong();
                    Movie movie = movieRepo.findById(id).orElse(null);

                    Genre genre = null;
                    if (movieNode.has("genre_ids") && !movieNode.get("genre_ids").isEmpty()) {
                        int genreId = movieNode.get("genre_ids").get(0).asInt();
                        try {
                            genre = Genre.fromTmdbId(genreId);
                        } catch (IllegalArgumentException ignored) {}
                    }

                    if (movie == null) {
                        movie = Movie.builder()
                                .id(id)
                                .title(movieNode.path("title").asText(""))
                                .overview(movieNode.path("overview").asText(""))
                                .releaseDate(movieNode.path("release_date").asText(""))
                                .posterPath(movieNode.path("poster_path").asText(""))
                                .genre(genre)
                                .createdAt(now)
                                .updatedAt(now)
                                .build();
                    } else {
                        movie.setTitle(movieNode.path("title").asText(""));
                        movie.setOverview(movieNode.path("overview").asText(""));
                        movie.setReleaseDate(movieNode.path("release_date").asText(""));
                        movie.setPosterPath(movieNode.path("poster_path").asText(""));
                        movie.setGenre(genre);
                        movie.setUpdatedAt(now);
                    }

                    movieRepo.save(movie);
                }
            }

        } catch (Exception e) {
            log.error("Error syncing movies", e);
        }
    }

    private void syncCreditsForMovies() {
        var allMovies = movieRepo.findAll();

        for (Movie movie : allMovies) {
            try {
                String url = tmdbConfig.baseUrl("/movie/" + movie.getId() + "/credits");

                HttpRequest request = HttpRequest.newBuilder()
                        .uri(URI.create(url))
                        .header("accept", "application/json")
                        .GET()
                        .build();

                HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
                JsonNode json = mapper.readTree(response.body());

                JsonNode cast = json.get("cast");
                if (cast == null) continue;

                for (int i = 0; i < Math.min(3, cast.size()); i++) {
                    JsonNode actorNode = cast.get(i);

                    Employment emp = Employment.builder()
                            .movieId(movie.getId())
                            .actorId(actorNode.get("id").asLong())
                            .characterName(actorNode.path("character").asText(""))
                            .createdAt(OffsetDateTime.now())
                            .updatedAt(OffsetDateTime.now())
                            .build();

                    employmentRepo.save(emp);
                }

            } catch (Exception e) {
                log.error("Error syncing credits for movie {}", movie.getId(), e);
            }
        }
    }

    private void syncActorsFromEmployment() {
        Set<Long> uniqueActorIds = new HashSet<>();

        employmentRepo.findAll()
                .forEach(emp -> uniqueActorIds.add(emp.getActorId()));

        for (Long actorId : uniqueActorIds) {
            try {
                Actor actor = actorRepo.findById(actorId).orElse(null);
                OffsetDateTime now = OffsetDateTime.now();

                if (actor != null) {
                    continue;
                }

                String url = tmdbConfig.baseUrl("/person/" + actorId);

                HttpRequest request = HttpRequest.newBuilder()
                        .uri(URI.create(url))
                        .header("accept", "application/json")
                        .GET()
                        .build();

                HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
                JsonNode json = mapper.readTree(response.body());

                LocalDate birthday = null;
                if (json.has("birthday") && !json.get("birthday").isNull()) {
                    String bd = json.get("birthday").asText();
                    if (!bd.isBlank()) {
                        birthday = LocalDate.parse(bd);
                    }
                }

                actor = Actor.builder()
                        .id(json.get("id").asLong())
                        .name(json.path("name").asText(""))
                        .biography(json.path("biography").asText(""))
                        .birthday(birthday)
                        .gender(json.path("gender").asInt(0))
                        .profilePath(json.path("profile_path").asText(""))
                        .createdAt(now)
                        .updatedAt(now)
                        .build();

                actorRepo.save(actor);

            } catch (Exception e) {
                log.error("Error syncing actor {}", actorId, e);
            }
        }
    }
}
