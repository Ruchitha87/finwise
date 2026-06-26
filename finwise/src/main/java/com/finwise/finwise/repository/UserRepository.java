package com.finwise.finwise.repository;

import java.util.Optional;
import com.finwise.finwise.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}