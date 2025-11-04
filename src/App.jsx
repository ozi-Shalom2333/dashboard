import React, { useState, useEffect, memo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  Menu, X, Home, Users, BarChart3, Settings, Bell, Search,
  TrendingUp, TrendingDown, DollarSign, ShoppingCart, Eye,
  MessageSquare, Users as UsersIcon, FileText
} from 'lucide-react';
import PropTypes from 'prop-types';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const salesData = [
    { month: 'Jan', sales: 4000, revenue: 2400, id: 'jan' },
    { month: 'Feb', sales: 3000, revenue: 1398, id: 'feb' },
    { month: 'Mar', sales: 2000, revenue: 9800, id: 'mar' },
    { month: 'Apr', sales: 2780, revenue: 3908, id: 'apr' },
    { month: 'May', sales: 1890, revenue: 4800, id: 'may' },
    { month: 'Jun', sales: 2390, revenue: 3800, id: 'jun' },
  ];

  const userGrowthData = [
    { month: 'Jan', users: 1200, id: 'jan' },
    { month: 'Feb', users: 1900, id: 'feb' },
    { month: 'Mar', users: 2100, id: 'mar' },
    { month: 'Apr', users: 2800, id: 'apr' },
    { month: 'May', users: 3200, id: 'may' },
    { month: 'Jun', users: 3900, id: 'jun' },
  ];

  const categoryData = [
    { name: 'Electronics', value: 45, colors: 'bg-purple-500', color: '#8b5cf6', id: 'electronics' },
    { name: 'Clothing', value: 25, colors: 'bg-cyan-500', color: '#06b6d4', id: 'clothing' },
    { name: 'Books', value: 15, colors: 'bg-green-500', color: '#10b981', id: 'books' },
    { name: 'Others', value: 15, colors: 'bg-yellow-500', color: '#f59e0b', id: 'others' },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'Made a purchase', time: '2 min ago', type: 'purchase' },
    { id: 2, user: 'Sarah Smith', action: 'Updated profile', time: '5 min ago', type: 'update' },
    { id: 3, user: 'Mike Johnson', action: 'Left a review', time: '10 min ago', type: 'review' },
    { id: 4, user: 'Emma Wilson', action: 'Signed up', time: '15 min ago', type: 'signup' },
  ];

  const topProducts = [
    { name: 'Wireless Headphones', sales: 1250, growth: 12.5, id: 'headphones' },
    { name: 'Smart Watch', sales: 980, growth: -3.2, id: 'watch' },
    { name: 'Laptop Stand', sales: 750, growth: 8.1, id: 'stand' },
    { name: 'Phone Case', sales: 640, growth: 15.7, id: 'case' },
  ];

  const StatCard = memo(({ title, value, change, icon: Icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <div className="flex items-center mt-2">
            {change > 0 ? (
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" aria-hidden="true" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500 mr-1" aria-hidden="true" />
            )}
            <span className={`text-sm font-medium ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {Math.abs(change)}%
            </span>
            <span className="text-sm text-gray-500 ml-1">vs last month</span>
          </div>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" aria-hidden="true" />
        </div>
      </div>
    </div>
  ));

  StatCard.propTypes = {
    title: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    change: PropTypes.number.isRequired,
    icon: PropTypes.elementType.isRequired,
    color: PropTypes.string.isRequired,
  };

  const Sidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${
      sidebarOpen ? 'translate-x-0' : '-translate-x-full'
    } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
      <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="mt-6">
        <div className="px-6 mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Main</p>
        </div>
        <div className="space-y-1 px-3">
          {[
            { icon: Home, label: 'Overview', active: true, path: '/overview' },
            { icon: BarChart3, label: 'Analytics', path: '/analytics' },
            { icon: Users, label: 'Customers', path: '/customers' },
            { icon: ShoppingCart, label: 'Orders', path: '/orders' },
            { icon: FileText, label: 'Products', path: '/products' },
          ].map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? 'bg-indigo-50 text-indigo-700 border-r-2 border-indigo-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
              aria-current={item.active ? 'page' : undefined}
            >
              <item.icon className="w-5 h-5 mr-3" aria-hidden="true" />
              {item.label}
            </a>
          ))}
        </div>

        <div className="px-6 mt-8 mb-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Settings</p>
        </div>
        <div className="space-y-1 px-3">
          {[
            { icon: Settings, label: 'Settings', path: '/settings' },
            { icon: Bell, label: 'Notifications', path: '/notifications' },
          ].map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <item.icon className="w-5 h-5 mr-3" aria-hidden="true" />
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );

  const TimeDisplay = memo(({ time }) => (
    <p className="text-sm text-gray-500">
      {time.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }) + ' WAT'}
    </p>
  ));

  TimeDisplay.propTypes = {
    time: PropTypes.instanceOf(Date).isRequired,
  };

  return (
    <div className="min-h-screen flex lg:flex-row bg-gray-50">
      <Sidebar />

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className=" flex-1">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100"
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="ml-4 lg:ml-0">
                <h2 className="text-lg font-semibold text-gray-900">Overview</h2>
                <TimeDisplay time={currentTime} />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative hidden md:block">
                <label htmlFor="search" className="sr-only">Search</label>
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" aria-hidden="true" />
                <input
                  id="search"
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <button className="relative p-2 rounded-lg hover:bg-gray-100" aria-label="Notifications">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">JD</span>
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">John Doe</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6 flex-1 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Revenue"
              value="$45,231"
              change={12.5}
              icon={DollarSign}
              color="bg-green-500"
            />
            <StatCard
              title="Total Orders"
              value="1,423"
              change={8.2}
              icon={ShoppingCart}
              color="bg-blue-500"
            />
            <StatCard
              title="Active Users"
              value="3,892"
              change={-2.1}
              icon={Users}
              color="bg-purple-500"
            />
            <StatCard
              title="Page Views"
              value="28,431"
              change={15.3}
              icon={Eye}
              color="bg-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Sales Overview</h3>
                <div className="flex space-x-2">
                  <span className="flex items-center text-sm text-gray-600">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full mr-2"></div>
                    Sales
                  </span>
                  <span className="flex items-center text-sm text-gray-600">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full mr-2"></div>
                    Revenue
                  </span>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#6366f1" radius={4} />
                    <Bar dataKey="revenue" fill="#10b981" radius={4} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={userGrowthData}>
                    <defs>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="users"
                      stroke="#8b5cf6"
                      fillOpacity={1}
                      fill="url(#colorUsers)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry) => (
                        <Cell key={entry.id} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {categoryData.map((item) => (
                  <div key={item.id} className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${item.colors}`}></div>
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'purchase' ? 'bg-green-100 text-green-600' :
                      activity.type === 'update' ? 'bg-blue-100 text-blue-600' :
                      activity.type === 'review' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-purple-100 text-purple-600'
                    }`}>
                      {activity.type === 'purchase' ? <ShoppingCart className="w-4 h-4" aria-hidden="true" /> :
                       activity.type === 'update' ? <Settings className="w-4 h-4" aria-hidden="true" /> :
                       activity.type === 'review' ? <MessageSquare className="w-4 h-4" aria-hidden="true" /> :
                       <UsersIcon className="w-4 h-4" aria-hidden="true" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                      <p className="text-sm text-gray-500">{activity.action}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-center text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                View all activities
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h3>
              <div className="space-y-4">
                {topProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.sales} sales</p>
                    </div>
                    <div className="flex items-center">
                      {product.growth > 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" aria-hidden="true" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500 mr-1" aria-hidden="true" />
                      )}
                      <span className={`text-sm font-medium ${
                        product.growth > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {Math.abs(product.growth)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;