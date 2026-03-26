package com.amhara.media.service;

import com.amhara.media.dto.AnalyticsDto;
import com.amhara.media.dto.ArticleResponseDto;
import com.amhara.media.entity.Article;
import com.amhara.media.repository.ArticleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsServiceImpl implements AnalyticsService {

    private final ArticleRepository articleRepository;

    @Override
    public AnalyticsDto getSystemAnalytics() {
        AnalyticsDto analytics = new AnalyticsDto();
        
        analytics.setTotalArticles(articleRepository.count());
        
        analytics.setArticlesByStatus(articleRepository.countArticlesByStatus().stream()
                .collect(Collectors.toMap(o -> o[0].toString(), o -> (Long) o[1])));
        
        analytics.setArticlesByCategory(articleRepository.countArticlesByCategory().stream()
                .collect(Collectors.toMap(o -> o[0].toString(), o -> (Long) o[1])));
        
        analytics.setTop5Articles(articleRepository.findTop5MostViewed().stream()
                .map(this::mapToDto).collect(Collectors.toList()));
        
        analytics.setArticlesByMonth(articleRepository.countArticlesByMonth().stream()
                .collect(Collectors.toMap(o -> o[0].toString(), o -> (Long) o[1])));
        
        return analytics;
    }

    private ArticleResponseDto mapToDto(Article article) {
        ArticleResponseDto dto = new ArticleResponseDto();
        dto.setId(article.getId());
        dto.setTitle(article.getTitle());
        dto.setContent(article.getContent());
        dto.setStatus(article.getStatus());
        dto.setAuthorName(article.getAuthor().getName());
        dto.setCategoryName(article.getCategory() != null ? article.getCategory().getName() : null);
        dto.setCreatedAt(article.getCreatedAt());
        dto.setPublishedAt(article.getPublishedAt());
        dto.setViewCount(article.getViewCount());
        return dto;
    }
}
