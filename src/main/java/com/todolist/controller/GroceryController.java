package com.todolist.controller;

import com.todolist.model.Grocery;
import com.todolist.repository.GroceryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/groceries")
@CrossOrigin(origins = "*")
public class GroceryController {

    @Autowired
    private GroceryRepository groceryRepository;

    @GetMapping
    public List<Grocery> getAllGroceries() {
        return groceryRepository.findAllByOrderByNameAsc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Grocery> getGroceryById(@PathVariable Long id) {
        Optional<Grocery> grocery = groceryRepository.findById(id);
        return grocery.map(ResponseEntity::ok)
                   .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Grocery> createGrocery(@RequestBody Grocery grocery) {
        Grocery savedGrocery = groceryRepository.save(grocery);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedGrocery);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Grocery> updateGrocery(@PathVariable Long id, @RequestBody Grocery groceryDetails) {
        Optional<Grocery> optionalGrocery = groceryRepository.findById(id);
        
        if (optionalGrocery.isPresent()) {
            Grocery grocery = optionalGrocery.get();
            grocery.setName(groceryDetails.getName());
            grocery.setCategory(groceryDetails.getCategory());
            grocery.setQuantity(groceryDetails.getQuantity());
            grocery.setUnit(groceryDetails.getUnit());
            grocery.setPrice(groceryDetails.getPrice());
            Grocery updatedGrocery = groceryRepository.save(grocery);
            return ResponseEntity.ok(updatedGrocery);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGrocery(@PathVariable Long id) {
        if (groceryRepository.existsById(id)) {
            groceryRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}


