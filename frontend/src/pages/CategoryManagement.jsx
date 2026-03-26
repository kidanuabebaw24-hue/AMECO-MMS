import React, { useEffect, useState } from 'react';
import {
    FolderPlus,
    Edit3,
    Trash2,
    Hash,
    X
} from 'lucide-react';
import apiClient from '../api/apiClient';
import Button from '../components/common/Button';
import { Card } from '../components/common/Card';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';

const CategoryManagement = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCategory, setNewCategory] = useState({ name: '', description: '' });
    const [createLoading, setCreateLoading] = useState(false);

    const fetchCategories = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get('/categories');
            setCategories(response.data);
        } catch (error) {
            console.error("Failed to fetch categories", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleCreateCategory = async (e) => {
        e.preventDefault();
        setCreateLoading(true);
        try {
            await apiClient.post('/categories', newCategory);
            setIsModalOpen(false);
            setNewCategory({ name: '', description: '' });
            fetchCategories();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to create category");
        } finally {
            setCreateLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black text-gray-900">Categories</h2>
                    <p className="text-gray-500 mt-1">Organize content into structured segments.</p>
                </div>
                <Button
                    icon={FolderPlus}
                    size="lg"
                    onClick={() => setIsModalOpen(true)}
                >
                    New Category
                </Button>
            </div>

            <Card>
                <Table
                    headers={['Category Name', 'Slug', 'Parent', 'Actions']}
                    data={categories}
                    loading={loading}
                    renderRow={(cat) => (
                        <>
                            <td className="px-6 py-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-xs uppercase">
                                        {cat.name[0]}
                                    </div>
                                    <span className="text-sm font-bold text-gray-900">{cat.name}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center text-xs text-gray-400 font-mono">
                                    <Hash size={12} className="mr-1 opacity-50" />
                                    {cat.name.toLowerCase().replace(/\s+/g, '-')}
                                </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                                {cat.parentName || <span className="text-gray-300 italic">None</span>}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                    <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                                        <Edit3 size={16} />
                                    </button>
                                    <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </>
                    )}
                />
            </Card>

            {/* Creation Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden transform animate-in zoom-in-95 duration-300">
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-black text-gray-900">New Category</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-900">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleCreateCategory} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all"
                                        placeholder="e.g. Technology"
                                        value={newCategory.name}
                                        onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Description</label>
                                    <textarea
                                        rows={3}
                                        className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all resize-none"
                                        placeholder="Briefly describe this category..."
                                        value={newCategory.description}
                                        onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                                    />
                                </div>
                                <div className="flex items-center gap-4 pt-4">
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        className="flex-1"
                                        onClick={() => setIsModalOpen(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="primary"
                                        className="flex-1 shadow-lg shadow-primary-200"
                                        loading={createLoading}
                                    >
                                        Create
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryManagement;
