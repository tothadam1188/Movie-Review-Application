package hu.unideb.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.OffsetDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity(name = "EMPLOYMENTS")
public class Employment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long movieId;
    private Long actorId;
    private String characterName;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
}
