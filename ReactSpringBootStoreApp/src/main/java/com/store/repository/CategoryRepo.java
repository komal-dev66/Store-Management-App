package com.store.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.store.model.Category;

@Repository
public interface CategoryRepo extends JpaRepository<Category, Integer> {

    // Custom query method: fetch category by exact name
    Category findByName(String name);

}
