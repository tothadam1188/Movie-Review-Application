package hu.unideb.runner;

import hu.unideb.service.TmdbSyncService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Order(1)
public class TmdbSyncRunner implements CommandLineRunner {

    private final TmdbSyncService syncService;

    @Override
    public void run(String... args) {
        syncService.sync();
    }
}
