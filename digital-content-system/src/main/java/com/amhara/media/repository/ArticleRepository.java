package com.amhara.media.repository;

import com.amhara.media.entity.Article;
import com.amhara.media.entity.ArticleStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ArticleRepository extends JpaRepository<Article, Long> {
    Page<Article> findByStatus(ArticleStatus status, Pageable pageable);
    Page<Article> findByCategoryId(Long categoryId, Pageable pageable);
    Page<Article> findByAuthorId(Long authorId, Pageable pageable);

    @Query("SELECT a.status, COUNT(a) FROM Article a GROUP BY a.status")
    List<Object[]> countArticlesByStatus();

    @Query("SELECT a.category.name, COUNT(a) FROM Article a WHERE a.category IS NOT NULL GROUP BY a.category.name")
    List<Object[]> countArticlesByCategory();

    @Query("SELECT a FROM Article a ORDER BY a.viewCount DESC LIMIT 5")
    List<Article> findTop5MostViewed();

    @Query("SELECT FUNCTION('date_trunc', 'month', a.createdAt) as month, COUNT(a) FROM Article a GROUP BY 1 ORDER BY 1")
    List<Object[]> countArticlesByMonth();

    @Query("SELECT a FROM Article a WHERE a.status = 'PUBLISHED' AND (LOWER(a.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(a.content) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Article> searchPublishedArticles(String keyword, Pageable pageable);

    @Query("SELECT a FROM Article a WHERE a.status = 'PUBLISHED' AND a.category.id = :categoryId")
    Page<Article> findPublishedByCategoryId(Long categoryId, Pageable pageable);
}
