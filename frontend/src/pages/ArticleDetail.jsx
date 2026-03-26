import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Calendar,
    User,
    Tag,
    Eye,
    CheckCircle2,
    Globe2,
    RotateCcw,
    Edit3
} from 'lucide-react';
import apiClient from '../api/apiClient';
import Button from '../components/common/Button';
import { Card, CardContent } from '../components/common/Card';
import Badge from '../components/common/Badge';
import { useAuth } from '../context/AuthContext';

const ArticleDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);

    const userRole = user?.role?.replace('ROLE_', '');
    const isAuthor = userRole === 'AUTHOR';
    const isEditor = userRole === 'EDITOR';
    const isReporter = userRole === 'REPORTER';
    const isNewsreader = userRole === 'NEWSREADER';

    const fetchArticle = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get(`/articles/${id}`);
            setArticle(response.data);
        } catch (error) {
            console.error("Failed to fetch article", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticle();
    }, [id]);

    const handleAction = async (action) => {
        setActionLoading(true);
        try {
            let endpoint = '';
            if (action === 'SUBMIT') endpoint = `/articles/${id}/submit`;
            if (action === 'APPROVE') endpoint = `/articles/${id}/approve`;
            if (action === 'PUBLISH') endpoint = `/articles/${id}/publish`;
            if (action === 'PRESENT') endpoint = `/articles/${id}/present`;

            await apiClient.put(endpoint); // Backend uses PUT for these
            fetchArticle();
        } catch (error) {
            alert("Operation failed");
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin" />
            </div>
        );
    }

    if (!article) return <div className="text-center py-20 font-bold text-gray-400 text-xl">Article not found.</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/articles')}
                    className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors"
                >
                    <ChevronLeft size={20} className="mr-1" /> Back
                </button>
                <div className="flex items-center gap-3">
                    {isAuthor && (
                        <Button
                            variant="secondary"
                            icon={Edit3}
                            onClick={() => navigate(`/articles/edit/${id}`)}
                        >
                            Edit
                        </Button>
                    )}
                    {article.status === 'DRAFT' && isAuthor && (
                        <Button
                            variant="primary"
                            icon={RotateCcw}
                            loading={actionLoading}
                            onClick={() => handleAction('SUBMIT')}
                        >
                            Submit
                        </Button>
                    )}
                    {article.status === 'SUBMITTED' && isEditor && (
                        <Button
                            variant="success"
                            icon={CheckCircle2}
                            loading={actionLoading}
                            onClick={() => handleAction('APPROVE')}
                        >
                            Forward
                        </Button>
                    )}
                    {article.status === 'APPROVED' && isReporter && (
                        <Button
                            variant="primary"
                            icon={Globe2}
                            className="bg-sky-500"
                            loading={actionLoading}
                            onClick={() => handleAction('PUBLISH')}
                        >
                            Publish
                        </Button>
                    )}
                    {article.status === 'PUBLISHED' && isNewsreader && (
                        <Button
                            variant="primary"
                            icon={Mic2}
                            className="bg-purple-500 hover:bg-purple-600 border-none"
                            loading={actionLoading}
                            onClick={() => handleAction('PRESENT')}
                        >
                            Present
                        </Button>
                    )}
                </div>
            </div>

            <Card className="overflow-hidden border-none shadow-premium">
                <div className="h-2 bg-gradient-to-r from-primary-500 to-indigo-500" />
                <CardContent className="p-10 space-y-8">
                    <div className="space-y-4">
                        <Badge variant="primary" className="px-4 py-1.5 text-xs tracking-widest">{article.categoryName}</Badge>
                        <h1 className="text-4xl font-black text-gray-900 leading-tight">{article.title}</h1>

                        <div className="flex flex-wrap items-center gap-6 pt-2 text-gray-400">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-primary-600 font-bold text-xs">
                                    {article.authorEmail[0].toUpperCase()}
                                </div>
                                <span className="text-sm font-bold text-gray-600">{article.authorEmail}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm font-medium">
                                <Calendar size={16} />
                                {new Date(article.createdAt).toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-2 text-sm font-medium">
                                <Eye size={16} />
                                {article.viewCount} Views
                            </div>
                        </div>
                    </div>

                    <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed font-medium">
                        {article.content.split('\n').map((para, i) => (
                            <p key={i} className="mb-4">{para}</p>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default ArticleDetail;
