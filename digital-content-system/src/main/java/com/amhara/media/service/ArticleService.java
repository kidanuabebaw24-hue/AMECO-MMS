package com.amhara.media.service;

import com.amhara.media.dto.ArticleDto;
import com.amhara.media.dto.ArticleListResponse;
import com.amhara.media.dto.ArticleResponseDto;
import com.amhara.media.entity.ArticleStatus;

public interface ArticleService {
    ArticleResponseDto createArticle(ArticleDto articleDto);
    ArticleResponseDto submitArticle(Long id);
    ArticleResponseDto approveArticle(Long id);
    ArticleResponseDto publishArticle(Long id);
    ArticleResponseDto presentArticle(Long id);
    ArticleResponseDto getArticleById(Long id, boolean isPublic);
    ArticleListResponse getAllArticles(int pageNo, int pageSize, String sortBy, String sortDir, ArticleStatus status);
    ArticleListResponse searchArticles(String keyword, int pageNo, int pageSize, String sortBy, String sortDir);
    ArticleListResponse getPublishedArticlesByCategory(Long categoryId, int pageNo, int pageSize, String sortBy, String sortDir);
}
