package hu.unideb.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.*;

import java.time.LocalDate;
import java.time.OffsetDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity(name = "ACTORS")
public class Actor {

    @Id
    private Long id;

    private String name;
    @Column(length = 5000)
    private String biography;
    private LocalDate birthday;
    private Integer gender;
    private String profilePath;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
}
