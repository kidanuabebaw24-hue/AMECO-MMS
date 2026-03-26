import React, { useEffect, useState } from 'react';
import {
    UserPlus,
    ShieldCheck,
    Mail,
    MoreHorizontal,
    UserCircle,
    Lock,
    Shield
} from 'lucide-react';
import apiClient from '../api/apiClient';
import Button from '../components/common/Button';
import { Card } from '../components/common/Card';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'ROLE_AUTHOR'
    });

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await apiClient.get('/users');
            setUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch users", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleCreateUser = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await apiClient.post('/users', formData);
            setIsModalOpen(false);
            setFormData({ name: '', email: '', password: '', role: 'ROLE_AUTHOR' });
            fetchUsers();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to create user");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleToggleStatus = async (userId, currentStatus) => {
        try {
            const newStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
            await apiClient.put(`/users/${userId}/status`, { status: newStatus });
            fetchUsers();
        } catch (error) {
            alert("Failed to update status");
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black text-gray-900">User Management</h2>
                    <p className="text-gray-500 mt-1">Manage system administrators and content editors.</p>
                </div>
                <Button
                    icon={UserPlus}
                    size="lg"
                    onClick={() => setIsModalOpen(true)}
                >
                    Add User
                </Button>
            </div>

            <Card>
                <Table
                    headers={['User', 'Status', 'Role', 'Actions']}
                    data={users}
                    loading={loading}
                    renderRow={(user) => [
                        <td key="user" className="px-6 py-4">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 font-bold border border-gray-200 uppercase">
                                    {user.name ? user.name[0] : <UserCircle size={20} />}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-gray-900">{user.name || 'Unknown User'}</span>
                                    <span className="text-xs text-gray-400 font-medium flex items-center">
                                        <Mail size={12} className="mr-1" /> {user.email}
                                    </span>
                                </div>
                            </div>
                        </td>,
                        <td key="status" className="px-6 py-4">
                            <Badge variant={user.status === 'ACTIVE' ? 'success' : 'danger'}>{user.status}</Badge>
                        </td>,
                        <td key="role" className="px-6 py-4">
                            <div className="flex items-center text-sm font-bold text-gray-700">
                                <ShieldCheck size={16} className="mr-2 text-primary-500" />
                                {user.role?.replace('ROLE_', '') || 'USER'}
                            </div>
                        </td>,
                        <td key="actions" className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                                <button
                                    onClick={() => handleToggleStatus(user.id, user.status)}
                                    className={`p-2 rounded-lg transition-colors ${user.status === 'ACTIVE' ? 'text-orange-500 hover:bg-orange-50' : 'text-green-500 hover:bg-green-50'}`}
                                    title={user.status === 'ACTIVE' ? 'Suspend User' : 'Activate User'}
                                >
                                    <ShieldCheck size={18} />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                                    <MoreHorizontal size={18} />
                                </button>
                            </div>
                        </td>
                    ]}
                />
            </Card>

            {/* Create User Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Create New User"
                maxWidth="max-w-md"
            >
                <form onSubmit={handleCreateUser} className="space-y-5">
                    <Input
                        label="Full Name"
                        placeholder="John Doe"
                        icon={UserCircle}
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                    <Input
                        label="Email Address"
                        type="email"
                        placeholder="john@example.com"
                        icon={Mail}
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    <Input
                        label="Temporary Password"
                        type="password"
                        placeholder="••••••••"
                        icon={Lock}
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />

                    <div className="space-y-1.5">
                        <label className="text-sm font-black text-gray-700 ml-1 flex items-center">
                            System Role
                        </label>
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-500">
                                <Shield size={18} />
                            </div>
                            <select
                                className="w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-2xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 block p-3.5 pl-11 transition-all duration-200 outline-none hover:border-gray-300 appearance-none"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                required
                            >
                                <option value="ROLE_ADMIN">Administrator</option>
                                <option value="ROLE_EDITOR">Editor</option>
                                <option value="ROLE_AUTHOR">Author</option>
                                <option value="ROLE_REPORTER">Reporter</option>
                                <option value="ROLE_NEWSREADER">Newsreader</option>
                            </select>
                        </div>
                    </div>

                    <div className="pt-2">
                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full py-4 text-base"
                            loading={isSubmitting}
                        >
                            Create Account
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default UserManagement;
