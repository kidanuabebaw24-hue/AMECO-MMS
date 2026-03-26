import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import Login from '../pages/Login';
import DashboardLayout from '../layouts/DashboardLayout';
import AnalyticsDashboard from '../pages/AnalyticsDashboard';
import ArticleManagement from '../pages/ArticleManagement';
import UserManagement from '../pages/UserManagement';
import CategoryManagement from '../pages/CategoryManagement';
import ArticleEditor from '../pages/ArticleEditor';
import ArticleDetail from '../pages/ArticleDetail';

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            {/* Protected Dashboard Routes */}
            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<AnalyticsDashboard />} />

                {/* Articles routes restricted by role */}
                <Route
                    path="articles"
                    element={
                        <ProtectedRoute roles={['AUTHOR', 'EDITOR', 'REPORTER', 'NEWSREADER']}>
                            <ArticleManagement />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="articles/new"
                    element={
                        <ProtectedRoute roles={['AUTHOR']}>
                            <ArticleEditor />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="articles/edit/:id"
                    element={
                        <ProtectedRoute roles={['AUTHOR']}>
                            <ArticleEditor />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="articles/:id"
                    element={
                        <ProtectedRoute roles={['AUTHOR', 'EDITOR', 'REPORTER', 'NEWSREADER']}>
                            <ArticleDetail />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="categories"
                    element={
                        <ProtectedRoute roles={['ADMIN', 'EDITOR']}>
                            <CategoryManagement />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="users"
                    element={
                        <ProtectedRoute roles={['ADMIN']}>
                            <UserManagement />
                        </ProtectedRoute>
                    }
                />
                <Route path="settings" element={<div className="p-8"><h2 className="text-2xl font-black">Settings</h2><p className="text-gray-500 mt-2">System configuration coming soon.</p></div>} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default AppRouter;
