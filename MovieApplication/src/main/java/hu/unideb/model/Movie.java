package hu.unideb.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.OffsetDateTime;

@Entity(name = "MOVIES")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Movie {

    @Id
    private Long id;

    private String title;

    @Column(columnDefinition="TEXT")
    private String overview;

    private String releaseDate;
    private String posterPath;

    @Enumerated(EnumType.STRING)
    private Genre genre;

    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
}
