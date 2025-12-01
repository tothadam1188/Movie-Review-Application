package hu.unideb.model;

import lombok.Getter;

@Getter
public enum Genre {

    ACTION(28),
    ADVENTURE(12),
    ANIMATION(16),
    COMEDY(35),
    CRIME(80),
    DOCUMENTARY(99),
    DRAMA(18),
    FAMILY(10751),
    FANTASY(14),
    HISTORY(36),
    HORROR(27),
    MUSIC(10402),
    MYSTERY(9648),
    ROMANCE(10749),
    SCIFI(878),
    TV_MOVIE(10770),
    THRILLER(53),
    WAR(10752),
    WESTERN(37);

    private final int tmdbId;

    Genre(int tmdbId) {
        this.tmdbId = tmdbId;
    }

    public static Genre fromTmdbId(int id) {
        for (Genre g : values()) {
            if (g.tmdbId == id) return g;
        }
        throw new IllegalArgumentException("Unknown TMDB genre id: " + id);
    }
}
