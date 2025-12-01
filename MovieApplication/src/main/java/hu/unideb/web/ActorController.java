package hu.unideb.web;

import hu.unideb.model.Actor;
import lombok.NonNull;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
public interface ActorController {
    @GetMapping("/api/actor")
    List<Actor> getAll();

    @GetMapping(path = "/api/actor/download", produces = "text/csv")
    String download();

    @GetMapping("/api/actor/search")
    List<Actor> search(@NonNull @RequestParam Optional<Long> id, @NonNull @RequestParam Optional<String> name);

    @GetMapping("/api/actor/{id}")
    Actor getOne(@NonNull @PathVariable Long id);

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/api/actor/{id}")
    void deleteById(@NonNull @PathVariable Long id);

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/api/actor")
    Actor createOne(@NonNull @RequestBody Actor actor);

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/api/actor")
    Actor updateOne(@NonNull @RequestBody Actor actor);

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/api/actor/create")
    Actor createOneWithId(@NonNull @RequestBody Actor actor);

}
