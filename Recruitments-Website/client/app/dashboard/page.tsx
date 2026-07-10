"use client"

import { useAuth } from '@/lib/auth-context';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ProtectedRoute } from '@/components/protected-route'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { apiClient, ContactMessage } from '@/lib/api';

// Import the actual dashboard components
import TechnicalAdminDashboard from './technical/page';
import CorporateAdminDashboard from './corporate/page';
import CreativesAdminDashboard from './creatives/page';

export default function DashboardPage() {
  const { admin, logout } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState<ContactMessage[]>([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  // Fetch notification count and recent messages
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const [countData, messagesData] = await Promise.all([
          apiClient.getContactCount(),
          apiClient.getRecentContactMessages(5)
        ]);

        if (countData.success) {
          setNotificationCount(countData.count);
        }

        if (messagesData.success) {
          setNotifications(messagesData.data);
        }
      } catch (error) {
        console.error('Error fetching notifications:', error);
      }
    };

    fetchNotifications();
    // Refresh every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleMessageClick = (message: ContactMessage) => {
    setSelectedMessage(message);
    setShowDropdown(false);
  };

  const markAsRead = async (messageId: string) => {
    try {
      const result = await apiClient.markContactAsRead(messageId);

      if (result.success) {
        setNotificationCount(prev => Math.max(0, prev - 1));
        setNotifications(prev => 
          prev.map(msg => 
            msg._id === messageId ? { ...msg, status: 'read' } : msg
          )
        );
      }
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };


  if (!admin) return null;

  // For super admin, show the main dashboard with links
  if (admin.role === 'super_admin') {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold">HRCC Admin Dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back, {admin.username} ({admin.role.replace('_', ' ')})
                </p>
              </div>
              <div className="flex items-center space-x-4">
                {/* Notification Bell */}
                <div className="relative">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="relative"
                  >
                    <Bell className="h-4 w-4" />
                    {notificationCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {notificationCount > 9 ? '9+' : notificationCount}
                      </span>
                    )}
                  </Button>

                  {/* Dropdown */}
                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                      <div className="p-4 border-b">
                        <h3 className="font-semibold text-gray-900">Recent Messages</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-gray-500 text-center">
                            No new messages
                          </div>
                        ) : (
                          notifications.map((message) => (
                            <div
                              key={message._id}
                              className="p-4 border-b hover:bg-gray-50 cursor-pointer"
                              onClick={() => handleMessageClick(message)}
                            >
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900">{message.name}</p>
                                  <p className="text-sm text-gray-600 truncate">{message.query}</p>
                                  <p className="text-xs text-gray-400 mt-1">
                                    {new Date(message.createdAt).toLocaleDateString()}
                                  </p>
                                </div>
                                {message.status === 'new' && (
                                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></div>
                                )}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <Button onClick={handleLogout} variant="outline">
                  Logout
                </Button>
              </div>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Dashboard</CardTitle>
                  <CardDescription>
                    Manage technical domain applications and candidates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/dashboard/technical?from=superadmin">
                    <Button className="w-full">Access Technical Dashboard</Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Creative Dashboard</CardTitle>
                  <CardDescription>
                    Manage creative domain applications and candidates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/dashboard/creatives?from=superadmin">
                    <Button className="w-full">Access Creative Dashboard</Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Corporate Dashboard</CardTitle>
                  <CardDescription>
                    Manage corporate domain applications and candidates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/dashboard/corporate?from=superadmin">
                    <Button className="w-full">Access Corporate Dashboard</Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Message Detail Modal */}
          {selectedMessage && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold">Message from {selectedMessage.name}</h2>
                  <div className="flex space-x-2">
                    {selectedMessage.status === 'new' && (
                      <Button
                        size="sm"
                        onClick={() => markAsRead(selectedMessage._id)}
                      >
                        Mark as Read
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedMessage(null)}
                    >
                      Close
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Email:</label>
                    <p className="text-gray-900">{selectedMessage.email}</p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-600">Date:</label>
                    <p className="text-gray-900">
                      {new Date(selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-600">Message:</label>
                    <div className="mt-1 p-3 bg-gray-50 rounded-md">
                      <p className="text-gray-900 whitespace-pre-wrap">{selectedMessage.query}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ProtectedRoute>
    );
  }

  // For domain-specific admins, render their specific dashboard directly
  switch (admin.role) {
    case 'technical_lead':
      return <TechnicalAdminDashboard />;
    case 'creative_lead':
      return <CreativesAdminDashboard />;
    case 'corporate_lead':
      return <CorporateAdminDashboard />;
    default:
      return (
        <ProtectedRoute>
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
              <p className="text-muted-foreground mb-4">
                You don&apos;t have permission to access this dashboard.
              </p>
              <Button onClick={handleLogout} variant="outline">
                Logout
              </Button>
            </div>
          </div>
        </ProtectedRoute>
      );
  }
}
