package hu.unideb.config;

import lombok.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Data
@Configuration
public class TmdbConfig {

    @Value("${tmdb.api.key}")
    private String apiKey;

    public String baseUrl(String path) {
        return "https://api.themoviedb.org/3" + path + "?api_key=" + apiKey + "&language=en-US";
    }
}