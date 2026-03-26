package com.amhara.media.dto;

import com.amhara.media.entity.ArticleStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ArticleResponseDto {
    private Long id;
    private String title;
    private String content;
    private ArticleStatus status;
    private String authorName;
    private String categoryName;
    private LocalDateTime createdAt;
    private LocalDateTime publishedAt;
    private Long viewCount;
}
