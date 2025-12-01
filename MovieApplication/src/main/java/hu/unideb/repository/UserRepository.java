package hu.unideb.repository;

import hu.unideb.model.User;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface UserRepository  extends CrudRepository<User, String> {
    List<User> findAll();
}
