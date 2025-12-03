package hu.unideb.repository;

import hu.unideb.model.Movie;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import java.util.List;
import java.util.Map;

public interface MovieRepository extends CrudRepository<Movie, Long> {
    List<Movie> findAll();

    @Query("""
    SELECT new map(
        m.genre as genre,
        COUNT(f) as count
    )
    FROM USERS u
    JOIN u.favourites f
    JOIN MOVIES m ON m.id = f
    GROUP BY m.genre
    ORDER BY COUNT(f) DESC
""")
    List<Map<String, Object>> findFavouriteStats();
}
