package hu.unideb.web;

import hu.unideb.model.Actor;
import hu.unideb.repository.ActorRepository;
import hu.unideb.repository.EmploymentRepository;
import lombok.AllArgsConstructor;
import lombok.NonNull;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.RestController;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@AllArgsConstructor
@Slf4j
public class ActorControllerImpl implements ActorController {
    private final ActorRepository repository;
    private final EmploymentRepository employmentRepository;

    @Override
    public List<Actor> getAll() {
        return repository.findAll();
    }

    @Override
    public Actor getOne(@NonNull final Long id) {
        return repository.findById(id).orElseThrow(IllegalArgumentException::new);
    }

    @Override
    public void deleteById(@NonNull Long id) {
        Actor actor = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        employmentRepository.deleteByActorId(id);
        repository.deleteById(id);
    }

    @Override
    public Actor createOne(@NonNull Actor actor) {
        actor.setCreatedAt(OffsetDateTime.now());
        actor.setUpdatedAt(OffsetDateTime.now());
        return repository.save(actor);
    }

    @Override
    public Actor updateOne(@NonNull Actor actor) {
        actor.setUpdatedAt(OffsetDateTime.now());
        return repository.save(actor);
    }

    @Override
    public Actor createOneWithId(@NonNull Actor actor) {
        if (actor.getId() == null) {
            throw new IllegalArgumentException("Id is required");
        }
        return repository.save(actor);
    }

    @Override
    public String download() {
        return repository.findAll()
                .stream()
                .map(s -> s.getId() + ";" +
                        s.getName())
                .collect(Collectors.joining("\n"));
    }


    @Override
    public List<Actor> search(
            @NonNull Optional<Long> id,
            @NonNull Optional<String> name){

        return repository.findAll()
                .stream()
                .filter(
                        actor -> id
                                .map(p -> p.equals(actor.getId()))
                                .orElse(true)
                )
                .filter(
                        actor -> name
                                .map(s -> actor.getName().equals(s))
                                .orElse(true)
                )
                .toList();
    }
}
