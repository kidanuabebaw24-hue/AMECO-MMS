import React, { useEffect, useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import {
    TrendingUp,
    FileText,
    CheckCircle,
    Clock,
    Eye,
    ArrowUpRight
} from 'lucide-react';
import apiClient from '../api/apiClient';
import { Card, CardHeader, CardContent } from '../components/common/Card';

const AnalyticsDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const response = await apiClient.get('/analytics/dashboard');
                setData(response.data);
            } catch (error) {
                console.error("Failed to fetch analytics", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="w-10 h-10 border-4 border-primary-100 border-t-primary-600 rounded-full animate-spin" />
            </div>
        );
    }

    // Transform maps for Recharts
    const statusData = data ? Object.entries(data.articlesByStatus).map(([name, value]) => ({ name, value })) : [];
    const categoryData = data ? Object.entries(data.articlesByCategory).map(([name, value]) => ({ name, value })) : [];
    const monthlyData = data ? Object.entries(data.articlesByMonth).map(([name, count]) => ({
        name: new Date(name).toLocaleDateString('default', { month: 'short' }),
        count
    })) : [];

    const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    const stats = [
        { label: 'Total Articles', value: data?.totalArticles, icon: <FileText size={24} className="text-primary-600" />, bg: 'bg-primary-50' },
        { label: 'Top Article Views', value: data?.top5Articles[0]?.viewCount || 0, icon: <Eye size={24} className="text-emerald-600" />, bg: 'bg-emerald-50' },
        { label: 'Monthly Growth', value: '+12%', icon: <TrendingUp size={24} className="text-amber-600" />, bg: 'bg-amber-50' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h2 className="text-2xl font-black text-gray-900">System Analytics</h2>
                <p className="text-gray-500 mt-1">Real-time insights across your digital content ecosystem.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} className="group hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300">
                        <CardContent className="flex items-center space-x-6">
                            <div className={`p-4 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform duration-300`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
                                <div className="flex items-baseline space-x-2">
                                    <h3 className="text-3xl font-black text-gray-900">{stat.value}</h3>
                                    {i === 2 && <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">↑</span>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Monthly Trend */}
                <Card className="lg:col-span-1">
                    <CardHeader className="flex justify-between items-center">
                        <h4 className="font-black text-sm uppercase tracking-wider text-gray-500">Content Growth</h4>
                        <Badge variant="primary">Last 6 Months</Badge>
                    </CardHeader>
                    <CardContent className="h-80 pt-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyData}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ fontWeight: 800, color: '#0ea5e9' }}
                                />
                                <Area type="monotone" dataKey="count" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Category Breakdown */}
                <Card className="lg:col-span-1">
                    <CardHeader>
                        <h4 className="font-black text-sm uppercase tracking-wider text-gray-500">Category Distribution</h4>
                    </CardHeader>
                    <CardContent className="h-80 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={10} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-xs font-black text-gray-400 uppercase">Topics</span>
                            <span className="text-xl font-black text-gray-900">{categoryData.length}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Top 5 Articles */}
            <Card>
                <CardHeader className="flex justify-between items-center">
                    <h4 className="font-black text-sm uppercase tracking-wider text-gray-500">Top Performing Articles</h4>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-gray-50">
                                    <th className="px-6 py-4 text-[10px] font-black uppercase text-gray-400">Content</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase text-gray-400">Category</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase text-gray-400">Views</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {data?.top5Articles.map((article) => (
                                    <tr key={article.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-xs uppercase">
                                                    {article.title[0]}
                                                </div>
                                                <span className="text-sm font-bold text-gray-900 truncate max-w-xs">{article.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant="info">{article.categoryName}</Badge>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-1.5 text-emerald-600 font-black text-sm">
                                                <ArrowUpRight size={14} />
                                                <span>{article.viewCount}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

// Re-use Badge here if not globally imported
const Badge = ({ children, variant }) => {
    const styles = {
        primary: 'bg-primary-50 text-primary-600 border border-primary-100',
        info: 'bg-sky-50 text-sky-600 border border-sky-100',
    };
    return <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${styles[variant]}`}>{children}</span>
};

export default AnalyticsDashboard;
