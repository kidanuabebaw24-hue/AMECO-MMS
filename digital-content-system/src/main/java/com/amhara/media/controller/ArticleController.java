package com.amhara.media.controller;

import com.amhara.media.dto.ArticleDto;
import com.amhara.media.dto.ArticleListResponse;
import com.amhara.media.dto.ArticleResponseDto;
import com.amhara.media.entity.ArticleStatus;
import com.amhara.media.service.ArticleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/articles")
@RequiredArgsConstructor
public class ArticleController {

    private final ArticleService articleService;

    @PreAuthorize("hasRole('AUTHOR')")
    @PostMapping
    public ResponseEntity<ArticleResponseDto> createArticle(@Valid @RequestBody ArticleDto articleDto) {
        return new ResponseEntity<>(articleService.createArticle(articleDto), HttpStatus.CREATED);
    }

    @PreAuthorize("hasRole('AUTHOR')")
    @PutMapping("/{id}/submit")
    public ResponseEntity<ArticleResponseDto> submitArticle(@PathVariable Long id) {
        return ResponseEntity.ok(articleService.submitArticle(id));
    }

    @PreAuthorize("hasRole('EDITOR')")
    @PutMapping("/{id}/approve")
    public ResponseEntity<ArticleResponseDto> approveArticle(@PathVariable Long id) {
        return ResponseEntity.ok(articleService.approveArticle(id));
    }

    @PreAuthorize("hasRole('REPORTER')")
    @PutMapping("/{id}/publish")
    public ResponseEntity<ArticleResponseDto> publishArticle(@PathVariable Long id) {
        return ResponseEntity.ok(articleService.publishArticle(id));
    }

    @PreAuthorize("hasRole('NEWSREADER')")
    @PutMapping("/{id}/present")
    public ResponseEntity<ArticleResponseDto> presentArticle(@PathVariable Long id) {
        return ResponseEntity.ok(articleService.presentArticle(id));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ArticleResponseDto> getArticle(@PathVariable Long id, 
                                                         @RequestParam(value = "isPublic", defaultValue = "true") boolean isPublic) {
        return ResponseEntity.ok(articleService.getArticleById(id, isPublic));
    }

    @GetMapping
    public ResponseEntity<ArticleListResponse> getAllArticles(
            @RequestParam(value = "pageNo", defaultValue = "0", required = false) int pageNo,
            @RequestParam(value = "pageSize", defaultValue = "10", required = false) int pageSize,
            @RequestParam(value = "sortBy", defaultValue = "createdAt", required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = "desc", required = false) String sortDir,
            @RequestParam(value = "status", required = false) ArticleStatus status
    ) {
        return ResponseEntity.ok(articleService.getAllArticles(pageNo, pageSize, sortBy, sortDir, status));
    }
}
