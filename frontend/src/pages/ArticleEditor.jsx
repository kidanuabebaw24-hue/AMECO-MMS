import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, X, FileText, Layout, Send } from 'lucide-react';
import apiClient from '../api/apiClient';
import Button from '../components/common/Button';
import { Card, CardContent } from '../components/common/Card';

const ArticleEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [fetchingCategories, setFetchingCategories] = useState(true);
    const [fetchingArticle, setFetchingArticle] = useState(!!id);

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        categoryId: '',
    });

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                // Fetch categories
                const catRes = await apiClient.get('/categories');
                setCategories(catRes.data);

                // Fetch article if editing
                if (id) {
                    const artRes = await apiClient.get(`/articles/${id}`);
                    setFormData({
                        title: artRes.data.title,
                        content: artRes.data.content,
                        categoryId: artRes.data.categoryId
                    });
                } else if (catRes.data.length > 0) {
                    setFormData(prev => ({ ...prev, categoryId: catRes.data[0].id }));
                }
            } catch (error) {
                console.error("Failed to fetch data", error);
            } finally {
                setFetchingCategories(false);
                setFetchingArticle(false);
            }
        };
        fetchInitialData();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (id) {
                await apiClient.put(`/articles/${id}`, formData);
            } else {
                await apiClient.post('/articles', formData);
            }
            navigate('/articles');
        } catch (error) {
            alert(error.response?.data?.message || "Failed to save article");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center shadow-inner">
                        <FileText size={24} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-gray-900">Create New Article</h2>
                        <p className="text-gray-500 text-sm">Draft your next masterpiece for the digital platform.</p>
                    </div>
                </div>
                <button
                    onClick={() => navigate('/articles')}
                    className="p-2 text-gray-400 hover:text-gray-900 hover:bg-white rounded-xl transition-all"
                >
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <Card className="border-none shadow-sm overflow-hidden">
                    <CardContent className="p-0">
                        <div className="bg-white p-8 space-y-6">
                            {/* Title Field */}
                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Article Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    placeholder="Enter a compelling title..."
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-lg font-bold focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all placeholder:text-gray-300"
                                    value={formData.title}
                                    onChange={handleChange}
                                />
                            </div>

                            {/* Category Selection */}
                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Category</label>
                                <div className="relative">
                                    <Layout className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <select
                                        name="categoryId"
                                        required
                                        disabled={fetchingCategories}
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all appearance-none"
                                        value={formData.categoryId}
                                        onChange={handleChange}
                                    >
                                        {fetchingCategories ? (
                                            <option>Loading categories...</option>
                                        ) : (
                                            categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                                            ))
                                        )}
                                    </select>
                                </div>
                            </div>

                            {/* Content Editor */}
                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Content</label>
                                <textarea
                                    name="content"
                                    required
                                    rows={15}
                                    placeholder="Tell your story..."
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all resize-none placeholder:text-gray-300"
                                    value={formData.content}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Sticky Action Footer */}
                        <div className="bg-gray-50 px-8 py-6 border-t border-gray-100 flex items-center justify-end space-x-4">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={() => navigate('/articles')}
                                className="bg-white"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="primary"
                                icon={Send}
                                loading={loading}
                                className="px-8 shadow-lg shadow-primary-200"
                            >
                                Save as Draft
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
};

export default ArticleEditor;
