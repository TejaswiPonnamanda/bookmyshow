package com.bookmyshow.controller;

import com.bookmyshow.entity.Show;
import com.bookmyshow.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
@CrossOrigin(origins = "http://localhost:3000")
public class ShowController {
    @Autowired
    private ShowService showService;

    @GetMapping
    public ResponseEntity<List<Show>> getAllShows(
            @RequestParam(required = false) Long movieId,
            @RequestParam(required = false) String city) {
        if (movieId != null && city != null) {
            return ResponseEntity.ok(showService.getShowsByMovieIdAndCity(movieId, city));
        }
        if (city != null) {
            return ResponseEntity.ok(showService.getShowsByCity(city));
        }
        return ResponseEntity.ok(showService.getAllShows());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Show> getShowById(@PathVariable Long id) {
        return showService.getShowById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

