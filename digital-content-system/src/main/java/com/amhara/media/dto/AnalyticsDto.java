package com.amhara.media.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsDto {
    private long totalArticles;
    private Map<String, Long> articlesByStatus;
    private Map<String, Long> articlesByCategory;
    private List<ArticleResponseDto> top5Articles;
    private Map<String, Long> articlesByMonth;
}
