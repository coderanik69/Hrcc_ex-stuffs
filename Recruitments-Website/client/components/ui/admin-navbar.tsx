"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, LogOut, Bell } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { apiClient } from "@/lib/api"

interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  query: string;
  status: string;
  createdAt: string;
}

interface AdminNavbarProps {
  title: string;
  onLogout?: () => void;
  showBackToHome?: boolean;
}

export function AdminNavbar({ title, onLogout, showBackToHome = false }: AdminNavbarProps) {
  const [notifications, setNotifications] = useState<ContactMessage[]>([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const searchParams = useSearchParams();
  const fromSuperAdmin = searchParams.get('from') === 'superadmin';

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

  return (
    <>
      <div className="border-b border-border bg-background">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Image src="/Logo Light Narrow.svg" alt="HackerRank" width={32} height={32} className="h-8" />
            </div>
            <div className="flex-1 text-center hidden sm:block">
              <h1 className="text-lg sm:text-xl font-semibold text-foreground">{title}</h1>
            </div>
            <div className="flex items-center space-x-4">
              {(showBackToHome || fromSuperAdmin) && (
                <Link href="/dashboard">
                  <Button variant="outline">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Home
                  </Button>
                </Link>
              )}
              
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

              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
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
    </>
  )
}


