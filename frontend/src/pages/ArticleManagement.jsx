import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    RotateCcw,
    CheckCircle2,
    Globe2,
    ChevronLeft,
    ChevronRight,
    AlertTriangle,
    Eye,
    Edit3,
    Mic2
} from 'lucide-react';
import apiClient from '../api/apiClient';
import Button from '../components/common/Button';
import { Card, CardContent } from '../components/common/Card';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';

const ArticleManagement = () => {
    const { user } = useAuth();
    const userRole = user?.role?.replace('ROLE_', '');
    const isAuthor = userRole === 'AUTHOR';
    const isEditor = userRole === 'EDITOR';
    const isReporter = userRole === 'REPORTER';
    const isNewsreader = userRole === 'NEWSREADER';

    const navigate = useNavigate();
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalElements, setTotalElements] = useState(0);
    const [page, setPage] = useState(0);
    const [query, setQuery] = useState('');
    const [status, setStatus] = useState('');
    const [category, setCategory] = useState('');

    const [actionLoading, setActionLoading] = useState(null);

    const fetchArticles = useCallback(async () => {
        setLoading(true);
        try {
            const endpoint = query
                ? `/articles/search?query=${query}&pageNo=${page}`
                : `/articles?pageNo=${page}${status ? `&status=${status}` : ''}`;

            const response = await apiClient.get(endpoint);
            setArticles(response.data.content);
            setTotalElements(response.data.totalElements);
        } catch (error) {
            console.error("Failed to fetch articles", error);
        } finally {
            setLoading(false);
        }
    }, [page, query, status]);

    useEffect(() => {
        fetchArticles();
    }, [fetchArticles]);

    const handleStatusChange = async (articleId, action) => {
        setActionLoading(articleId);
        try {
            let endpoint = '';
            if (action === 'SUBMIT') endpoint = `/articles/${articleId}/submit`;
            if (action === 'APPROVE') endpoint = `/articles/${articleId}/approve`;
            if (action === 'PUBLISH') endpoint = `/articles/${articleId}/publish`;
            if (action === 'PRESENT') endpoint = `/articles/${articleId}/present`;

            await apiClient.put(endpoint); // Backend uses PUT for these
            fetchArticles(); // Refresh list
        } catch (error) {
            alert(error.response?.data?.message || "Operation failed");
        } finally {
            setActionLoading(null);
        }
    };

    const getStatusVariant = (s) => {
        switch (s) {
            case 'PUBLISHED': return 'success';
            case 'PRESENTED': return 'neutral';
            case 'APPROVED': return 'info';
            case 'SUBMITTED': return 'warning';
            case 'DRAFT': return 'neutral';
            default: return 'neutral';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-black text-gray-900">
                        {isAuthor ? 'My Articles' : isEditor ? 'Editorial Review' : isReporter ? 'Content Publishing' : 'News Desk'}
                    </h2>
                    <p className="text-gray-500 mt-1">
                        {isAuthor ? 'Manage your drafts and submitted content.' : 'Review and manage content lifecycle.'}
                    </p>
                </div>
                {isAuthor && (
                    <Button
                        icon={Plus}
                        size="lg"
                        className="shadow-lg shadow-primary-200"
                        onClick={() => navigate('/articles/new')}
                    >
                        New Article
                    </Button>
                )}
            </div>

            {/* Filters Card */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col lg:flex-row items-center gap-4">
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by title or keyword..."
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all"
                                value={query}
                                onChange={(e) => { setQuery(e.target.value); setPage(0); }}
                            />
                        </div>
                        <div className="flex items-center gap-4 w-full lg:w-auto">
                            <select
                                className="flex-1 lg:w-48 px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:border-primary-500 outline-none"
                                value={status}
                                onChange={(e) => { setStatus(e.target.value); setPage(0); }}
                            >
                                <option value="">All Statuses</option>
                                <option value="DRAFT">Draft</option>
                                <option value="SUBMITTED">Submitted</option>
                                <option value="APPROVED">Approved</option>
                                <option value="PUBLISHED">Published</option>
                            </select>
                            <Button variant="secondary" icon={Filter}>More</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Articles Table */}
            <Card>
                <Table
                    headers={['Title', 'Author', 'Category', 'Status', 'Views', 'Actions']}
                    data={articles}
                    loading={loading}
                    renderRow={(article) => (
                        <>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-900 line-clamp-1">{article.title}</span>
                                    <span className="text-[10px] text-gray-400 font-medium">Updated 2h ago</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">{article.authorEmail}</td>
                            <td className="px-6 py-4">
                                <Badge variant="primary">{article.categoryName}</Badge>
                            </td>
                            <td className="px-6 py-4">
                                <Badge variant={getStatusVariant(article.status)}>{article.status}</Badge>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center text-sm font-black text-gray-700">
                                    <Eye size={12} className="mr-1.5 opacity-50" />
                                    {article.viewCount}
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    {article.status === 'DRAFT' && isAuthor && (
                                        <Button
                                            size="sm"
                                            variant="primary"
                                            icon={RotateCcw}
                                            loading={actionLoading === article.id}
                                            onClick={() => handleStatusChange(article.id, 'SUBMIT')}
                                        >
                                            Submit
                                        </Button>
                                    )}
                                    {article.status === 'SUBMITTED' && isEditor && (
                                        <Button
                                            size="sm"
                                            variant="success"
                                            icon={CheckCircle2}
                                            loading={actionLoading === article.id}
                                            onClick={() => handleStatusChange(article.id, 'APPROVE')}
                                        >
                                            Forward
                                        </Button>
                                    )}
                                    {article.status === 'APPROVED' && isReporter && (
                                        <Button
                                            size="sm"
                                            variant="primary"
                                            icon={Globe2}
                                            className="bg-sky-500 hover:bg-sky-600"
                                            loading={actionLoading === article.id}
                                            onClick={() => handleStatusChange(article.id, 'PUBLISH')}
                                        >
                                            Publish
                                        </Button>
                                    )}
                                    {article.status === 'PUBLISHED' && isNewsreader && (
                                        <Button
                                            size="sm"
                                            variant="success"
                                            icon={Mic2}
                                            className="bg-purple-500 hover:bg-purple-600 border-none"
                                            loading={actionLoading === article.id}
                                            onClick={() => handleStatusChange(article.id, 'PRESENT')}
                                        >
                                            Present
                                        </Button>
                                    )}
                                    <button
                                        onClick={() => navigate(`/articles/${article.id}`)}
                                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                                        title="View Article"
                                    >
                                        <Eye size={18} />
                                    </button>
                                    <button
                                        onClick={() => navigate(`/articles/edit/${article.id}`)}
                                        className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                        title="Edit Article"
                                    >
                                        <Edit3 size={18} />
                                    </button>
                                    <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                                        <MoreVertical size={18} />
                                    </button>
                                </div>
                            </td>
                        </>
                    )}
                />

                {/* Pagination */}
                {totalElements > 0 && (
                    <div className="px-6 py-4 border-t border-gray-50 flex items-center justify-between">
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                            Showing <span className="text-gray-900">{articles.length}</span> of <span className="text-gray-900">{totalElements}</span>
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                disabled={page === 0}
                                onClick={() => setPage(page - 1)}
                                className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-30 transition-colors"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <span className="w-10 h-10 flex items-center justify-center font-black text-sm bg-primary-50 text-primary-600 rounded-xl">
                                {page + 1}
                            </span>
                            <button
                                disabled={articles.length < 10}
                                onClick={() => setPage(page + 1)}
                                className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 disabled:opacity-30 transition-colors"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
};

export default ArticleManagement;
