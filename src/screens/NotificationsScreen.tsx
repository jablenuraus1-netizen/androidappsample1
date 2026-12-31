import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { Bell, CheckCheck } from 'lucide-react';

export const NotificationsScreen: React.FC = () => {
  const { notifications, readAllNotifications, unreadCount } = useComalo();

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">Notifications</h2>
          <p className="text-xs text-stone-400 mt-0.5">{unreadCount} unread alerts</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={readAllNotifications}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 border border-stone-800 text-xs font-bold text-orange-400 hover:bg-stone-800"
          >
            <CheckCheck className="w-4 h-4" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map(n => (
          <div
            key={n.id}
            className={`p-5 rounded-3xl border transition-all flex gap-4 ${
              n.read ? 'bg-stone-950 border-stone-800/80 opacity-75' : 'bg-stone-900/90 border-orange-500/40 shadow-lg'
            }`}
          >
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${n.read ? 'bg-stone-900 text-stone-500' : 'bg-orange-600/20 text-orange-400 border border-orange-500/30'}`}>
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold text-white text-base">{n.title}</h4>
                <span className="text-[10px] text-stone-500">{n.time}</span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">{n.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
