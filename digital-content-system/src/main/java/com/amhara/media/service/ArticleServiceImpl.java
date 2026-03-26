package com.amhara.media.service;

import com.amhara.media.dto.ArticleDto;
import com.amhara.media.dto.ArticleListResponse;
import com.amhara.media.dto.ArticleResponseDto;
import com.amhara.media.entity.*;
import com.amhara.media.exception.ResourceNotFoundException;
import com.amhara.media.repository.ArticleRepository;
import com.amhara.media.repository.AuditLogRepository;
import com.amhara.media.repository.CategoryRepository;
import com.amhara.media.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ArticleServiceImpl implements ArticleService {

    private final ArticleRepository articleRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final AuditLogRepository auditLogRepository;

    @Override
    @Transactional
    public ArticleResponseDto createArticle(ArticleDto articleDto) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User author = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));

        Category category = categoryRepository.findById(articleDto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category", "id", articleDto.getCategoryId().toString()));

        Article article = Article.builder()
                .title(articleDto.getTitle())
                .content(articleDto.getContent())
                .category(category)
                .author(author)
                .status(ArticleStatus.DRAFT)
                .build();

        Article savedArticle = articleRepository.save(article);
        createAuditLog("CREATE", "Article", savedArticle.getId(), email);
        
        return mapToDto(savedArticle);
    }

    @Override
    @Transactional
    public ArticleResponseDto submitArticle(Long id) {
        Article article = getArticleEntity(id);
        article.setStatus(ArticleStatus.SUBMITTED);
        Article updatedArticle = articleRepository.save(article);
        createAuditLog("SUBMIT", "Article", id, getCurrentUserEmail());
        return mapToDto(updatedArticle);
    }

    @Override
    @Transactional
    public ArticleResponseDto approveArticle(Long id) {
        Article article = getArticleEntity(id);
        article.setStatus(ArticleStatus.APPROVED);
        Article updatedArticle = articleRepository.save(article);
        createAuditLog("APPROVE", "Article", id, getCurrentUserEmail());
        return mapToDto(updatedArticle);
    }

    @Override
    @Transactional
    public ArticleResponseDto publishArticle(Long id) {
        Article article = getArticleEntity(id);
        article.setStatus(ArticleStatus.PUBLISHED);
        article.setPublishedAt(LocalDateTime.now());
        Article updatedArticle = articleRepository.save(article);
        createAuditLog("PUBLISH", "Article", id, getCurrentUserEmail());
        return mapToDto(updatedArticle);
    }

    @Override
    @Transactional
    public ArticleResponseDto presentArticle(Long id) {
        Article article = getArticleEntity(id);
        article.setStatus(ArticleStatus.PRESENTED);
        Article updatedArticle = articleRepository.save(article);
        createAuditLog("PRESENT", "Article", id, getCurrentUserEmail());
        return mapToDto(updatedArticle);
    }

    @Override
    @Transactional
    public ArticleResponseDto getArticleById(Long id, boolean isPublic) {
        Article article = getArticleEntity(id);
        if (isPublic && article.getStatus() == ArticleStatus.PUBLISHED) {
            article.setViewCount(article.getViewCount() + 1);
            articleRepository.save(article);
        }
        return mapToDto(article);
    }

    @Override
    public ArticleListResponse getAllArticles(int pageNo, int pageSize, String sortBy, String sortDir, ArticleStatus status) {
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(pageNo, pageSize, sort);
        Page<Article> articles = (status != null) ? articleRepository.findByStatus(status, pageable) : articleRepository.findAll(pageable);

        List<Article> listOfArticles = articles.getContent();
        List<ArticleResponseDto> content = listOfArticles.stream().map(this::mapToDto).collect(Collectors.toList());

        ArticleListResponse response = new ArticleListResponse();
        response.setContent(content);
        response.setPageNo(articles.getNumber());
        response.setPageSize(articles.getSize());
        response.setTotalElements(articles.getTotalElements());
        response.setTotalPages(articles.getTotalPages());
        response.setLast(articles.isLast());

        return response;
    }

    @Override
    public ArticleListResponse searchArticles(String keyword, int pageNo, int pageSize, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(pageNo, pageSize, sort);
        Page<Article> articles = articleRepository.searchPublishedArticles(keyword, pageable);
        return mapToPagedResponse(articles);
    }

    @Override
    public ArticleListResponse getPublishedArticlesByCategory(Long categoryId, int pageNo, int pageSize, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(pageNo, pageSize, sort);
        Page<Article> articles = articleRepository.findPublishedByCategoryId(categoryId, pageable);
        return mapToPagedResponse(articles);
    }

    private ArticleListResponse mapToPagedResponse(Page<Article> articles) {
        List<ArticleResponseDto> content = articles.getContent().stream().map(this::mapToDto).collect(Collectors.toList());
        ArticleListResponse response = new ArticleListResponse();
        response.setContent(content);
        response.setPageNo(articles.getNumber());
        response.setPageSize(articles.getSize());
        response.setTotalElements(articles.getTotalElements());
        response.setTotalPages(articles.getTotalPages());
        response.setLast(articles.isLast());
        return response;
    }

    private Article getArticleEntity(Long id) {
        return articleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Article", "id", id.toString()));
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    private void createAuditLog(String action, String entityType, Long entityId, String performedBy) {
        AuditLog log = AuditLog.builder()
                .action(action)
                .entityType(entityType)
                .entityId(entityId)
                .performedBy(performedBy)
                .build();
        auditLogRepository.save(log);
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
