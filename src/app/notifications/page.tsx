"use client";

import { useEffect, useState } from "react";
import { Loader2, Bell } from "lucide-react";

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const res = await fetch('/api/notifications');
                if (res.ok) {
                    const data = await res.json();
                    setNotifications(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchNotifications();
    }, []);

    if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Bell className="h-6 w-6" /> Notifications
            </h1>

            <div className="space-y-4">
                {notifications.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No notifications yet.</p>
                ) : (
                    notifications.map((notif: any) => (
                        <div key={notif._id} className={`p-4 rounded-xl border ${notif.read ? 'bg-white border-gray-100' : 'bg-blue-50 border-blue-100'}`}>
                            <p className="text-gray-800">{notif.message}</p>
                            <span className="text-xs text-gray-400 mt-2 block">{new Date(notif.createdAt).toLocaleString()}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
