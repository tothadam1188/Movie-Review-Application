package hu.unideb.web;

import hu.unideb.service.TmdbSyncService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/tmdb")
@RequiredArgsConstructor
public class TmdbSyncController {

    private final TmdbSyncService syncService;

    @PostMapping("/sync")
    public ResponseEntity<Void> syncTmdb() {
        syncService.sync();
        return ResponseEntity.ok().build();
    }
}