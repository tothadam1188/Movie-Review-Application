package hu.unideb.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import lombok.*;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.HashSet;
import java.util.Set;
import java.util.stream.Stream;

@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Builder
@Entity(name = "USERS")
public class User implements UserDetails, Comparable<User> {

    @EqualsAndHashCode.Include
    @Id
    @NonNull
    private String username;

    @JsonIgnore
    @NonNull
    private String password;

    private boolean admin;

    @ElementCollection
    @CollectionTable(name = "user_favourites", joinColumns = @JoinColumn(name = "username"))
    @Column(name = "movie_id")
    private Set<Long> favourites = new HashSet<>();

    @ElementCollection
    @CollectionTable(name = "user_viewed", joinColumns = @JoinColumn(name = "username"))
    @Column(name = "movie_id")
    private Set<Long> viewed = new HashSet<>();

    public Collection<? extends GrantedAuthority> getAuthorities() {
        return isAdmin()
                ? Stream.of("ROLE_USER","ROLE_ADMIN").map(SimpleGrantedAuthority::new).toList()
                : Stream.of("ROLE_USER").map(SimpleGrantedAuthority::new).toList();
    }

    @Override
    public int compareTo(User o) {
        return this.username.compareTo(o.getUsername());
    }
}
