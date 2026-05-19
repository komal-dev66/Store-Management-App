package com.store.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.store.model.Category;
import com.store.repository.CategoryRepo;

@RestController
@RequestMapping("/category")
@CrossOrigin(origins = "http://localhost:3000")   // Allow React Frontend
public class CategoryController {

    @Autowired
    private CategoryRepo categoryRepo;

    // ➤ GET all categories (React app calls this!)
    @GetMapping("/all")
    public List<Category> getAllCategories() {
        return categoryRepo.findAll();
    }

    // ➤ ADD new category
    @PostMapping("/add")
    public Category addCategory(@RequestBody Category category) {
        return categoryRepo.save(category);
    }

    // ➤ GET category by ID
    @GetMapping("/{id}")
    public Category getCategory(@PathVariable int id) {
        return categoryRepo.findById(id).orElse(null);
    }

    // ➤ DELETE category by ID
    @DeleteMapping("/delete/{id}")
    public String deleteCategory(@PathVariable int id) {
        categoryRepo.deleteById(id);
        return "Category deleted successfully!";
    }

    // ➤ UPDATE category
    @PutMapping("/update/{id}")
    public Category updateCategory(@PathVariable int id, @RequestBody Category category) {
        Category existing = categoryRepo.findById(id).orElse(null);
        if (existing != null) {
            existing.setName(category.getName());
        }
        return categoryRepo.save(existing);
    }
}