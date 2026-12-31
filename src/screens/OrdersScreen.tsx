import React from 'react';
import { useComalo } from '../context/ComaloContext';
import { Clock, CheckCircle2, Star, RotateCcw, ShoppingBag } from 'lucide-react';

export const OrdersScreen: React.FC = () => {
  const { ordersTab, setOrdersTab, ordersNow, ordersPast, rateOrder, reorder, navigate } = useComalo();

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-white tracking-tight">Your Orders</h2>
        <div className="flex bg-stone-900 border border-stone-800 rounded-2xl p-1">
          <button
            onClick={() => setOrdersTab('Now')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              ordersTab === 'Now' ? 'bg-orange-600 text-white shadow-md' : 'text-stone-400 hover:text-white'
            }`}
          >
            Now ({ordersNow.length})
          </button>
          <button
            onClick={() => setOrdersTab('Past')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              ordersTab === 'Past' ? 'bg-orange-600 text-white shadow-md' : 'text-stone-400 hover:text-white'
            }`}
          >
            Past
          </button>
        </div>
      </div>

      {ordersTab === 'Now' ? (
        <div className="space-y-4">
          {ordersNow.length === 0 ? (
            <div className="text-center py-16 bg-stone-900/50 border border-stone-800 rounded-3xl p-8">
              <ShoppingBag className="w-12 h-12 text-stone-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white mb-1">No active orders right now</h3>
              <p className="text-sm text-stone-400 mb-6">Hungry? Explore our menu and place your order in seconds.</p>
              <button
                onClick={() => navigate('Menu')}
                className="px-6 py-3 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-bold shadow-lg"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            ordersNow.map(order => (
              <div key={order.id} className="bg-stone-900/90 border border-orange-500/40 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
                      <h3 className="font-extrabold text-white text-lg">{order.id}</h3>
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5">{order.store} • {order.fulfillment}</p>
                  </div>
                  <span className="text-lg font-black text-orange-400">${order.total.toFixed(2)}</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-orange-400 bg-orange-950/30 border border-orange-500/30 px-4 py-3 rounded-2xl">
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 animate-spin" />
                      Preparing fresh at comal
                    </span>
                    <span>Ready in ~8 mins</span>
                  </div>

                  <div className="space-y-1 pt-2">
                    {order.items.map(i => (
                      <div key={i.uid} className="flex justify-between text-sm text-stone-300">
                        <span>{i.qty}× {i.name}</span>
                        <span className="font-medium text-stone-400">${(i.unitPrice * i.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {ordersPast.map(order => (
            <div key={order.id} className="bg-stone-900/90 border border-stone-800 rounded-3xl p-6 space-y-4 shadow-md">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <h3 className="font-extrabold text-white text-lg">{order.id}</h3>
                  <p className="text-xs text-stone-400 mt-0.5">{order.date} • {order.store} • {order.fulfillment}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-white">${order.total.toFixed(2)}</span>
                  <div className="flex items-center gap-1 text-xs text-emerald-400 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                {order.items.map(i => (
                  <div key={i.uid} className="flex justify-between text-sm text-stone-300">
                    <span>{i.qty}× {i.name}</span>
                    <span className="font-medium text-stone-400">${(i.unitPrice * i.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-stone-800">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={() => rateOrder(order.id, star)}
                      className="p-1 text-stone-600 hover:text-amber-500"
                    >
                      <Star className={`w-4 h-4 ${order.rating && star <= order.rating ? 'text-amber-500 fill-amber-500' : ''}`} />
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => reorder(order)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reorder</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
