package com.amhara.media.controller;

import com.amhara.media.dto.ArticleListResponse;
import com.amhara.media.dto.ArticleResponseDto;
import com.amhara.media.entity.ArticleStatus;
import com.amhara.media.service.ArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public/articles")
@RequiredArgsConstructor
public class PublicArticleController {

    private final ArticleService articleService;

    @GetMapping
    public ResponseEntity<ArticleListResponse> getPublishedArticles(
            @RequestParam(value = "pageNo", defaultValue = "0", required = false) int pageNo,
            @RequestParam(value = "pageSize", defaultValue = "10", required = false) int pageSize,
            @RequestParam(value = "sortBy", defaultValue = "publishedAt", required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = "desc", required = false) String sortDir
    ) {
        return ResponseEntity.ok(articleService.getAllArticles(pageNo, pageSize, sortBy, sortDir, ArticleStatus.PUBLISHED));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ArticleResponseDto> getArticle(@PathVariable Long id) {
        return ResponseEntity.ok(articleService.getArticleById(id, true));
    }

    @GetMapping("/search")
    public ResponseEntity<ArticleListResponse> searchArticles(
            @RequestParam(value = "query") String query,
            @RequestParam(value = "pageNo", defaultValue = "0", required = false) int pageNo,
            @RequestParam(value = "pageSize", defaultValue = "10", required = false) int pageSize,
            @RequestParam(value = "sortBy", defaultValue = "publishedAt", required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = "desc", required = false) String sortDir
    ) {
        return ResponseEntity.ok(articleService.searchArticles(query, pageNo, pageSize, sortBy, sortDir));
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<ArticleListResponse> getArticlesByCategory(
            @PathVariable Long categoryId,
            @RequestParam(value = "pageNo", defaultValue = "0", required = false) int pageNo,
            @RequestParam(value = "pageSize", defaultValue = "10", required = false) int pageSize,
            @RequestParam(value = "sortBy", defaultValue = "publishedAt", required = false) String sortBy,
            @RequestParam(value = "sortDir", defaultValue = "desc", required = false) String sortDir
    ) {
        return ResponseEntity.ok(articleService.getPublishedArticlesByCategory(categoryId, pageNo, pageSize, sortBy, sortDir));
    }
}
