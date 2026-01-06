
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { COLORS } from '../constants';

type CheckoutStep = 'review' | 'details';
type DeliveryMethod = 'pickup' | 'delivery';

const DELIVERY_FEE = 5.00;

const CartSidebar: React.FC = () => {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [step, setStep] = useState<CheckoutStep>('review');
  const [method, setMethod] = useState<DeliveryMethod>('pickup');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const finalTotal = method === 'delivery' ? totalPrice + DELIVERY_FEE : totalPrice;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = () => {
    const methodText = method === 'pickup' ? 'Store Pickup' : 'Home Delivery';
    const addressInfo = method === 'delivery' ? `\nAddress: ${formData.address}` : '';
    
    const message = encodeURIComponent(
      `Hello Sweet Bliss! I'd like to place an order.\n\n` +
      `Customer Details:\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Method: ${methodText}${addressInfo}\n\n` +
      `Order Items:\n` +
      `${items.map((item) => `- ${item.name} (x${item.quantity}) - ${item.price}`).join('\n')}\n\n` +
      `Subtotal: RM ${totalPrice.toFixed(2)}\n` +
      (method === 'delivery' ? `Delivery Fee: RM ${DELIVERY_FEE.toFixed(2)}\n` : '') +
      `Total: RM ${finalTotal.toFixed(2)}\n\n` +
      `Please confirm my order!`
    );
    window.open(`https://wa.me/60123213491?text=${message}`, '_blank');
  };

  const isFormValid = formData.name && formData.phone && (method === 'pickup' || formData.address);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" 
        onClick={() => {
          setIsCartOpen(false);
          setStep('review'); // Reset to review step when closing
        }}
      />
      
      {/* Sidebar */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md flex flex-col bg-white shadow-2xl animate-slide-in-right h-full">
          <div className="flex-1 flex flex-col py-8 overflow-y-auto px-6 sm:px-8">
            <div className="flex items-start justify-between mb-10">
              <div className="flex items-center space-x-4">
                {step === 'details' && (
                  <button onClick={() => setStep('review')} className="p-2 -ml-2 hover:opacity-50 transition-opacity">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                )}
                <h2 className="font-heading text-3xl uppercase tracking-tighter" style={{ color: COLORS.primary }}>
                  {step === 'review' ? 'Your Bag' : 'Details'}
                </h2>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setStep('review');
                }}
                className="p-2 -mr-2 text-gray-400 hover:text-gray-500 transition-colors"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-grow">
              {step === 'review' ? (
                items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-center opacity-40">
                    <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <p className="font-medium italic">Your sweet bag is empty...</p>
                  </div>
                ) : (
                  <ul className="space-y-8">
                    {items.map((item) => (
                      <li key={item.id} className="flex py-2 border-b border-gray-100 pb-8 last:border-0">
                        <div className="flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border border-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="ml-6 flex-1 flex flex-col">
                          <div className="flex justify-between font-bold text-sm uppercase tracking-tight" style={{ color: COLORS.primary }}>
                            <h3>{item.name}</h3>
                            <p className="ml-4">{item.price}</p>
                          </div>
                          <p className="mt-1 text-xs opacity-50 line-clamp-1 italic">{item.description}</p>
                          <div className="flex-1 flex items-end justify-between text-sm mt-4">
                            <div className="flex items-center border border-gray-200 rounded-full px-2 py-1">
                              <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-[#EBB442] transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />
                                </svg>
                              </button>
                              <span className="mx-3 font-bold text-xs">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-[#EBB442] transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                </svg>
                              </button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="font-bold text-[10px] uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors">
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : (
                <div className="space-y-8 animate-fadeIn">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#EBB442] focus:ring-1 focus:ring-[#EBB442] outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+6012-345-6789"
                      className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#EBB442] focus:ring-1 focus:ring-[#EBB442] outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Method</label>
                    <div className="flex p-1 bg-gray-100 rounded-2xl">
                      <button 
                        onClick={() => setMethod('pickup')}
                        className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${method === 'pickup' ? 'bg-white shadow-sm' : 'opacity-40 hover:opacity-60'}`}
                      >
                        Store Pickup
                      </button>
                      <button 
                        onClick={() => setMethod('delivery')}
                        className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${method === 'delivery' ? 'bg-white shadow-sm' : 'opacity-40 hover:opacity-60'}`}
                      >
                        Delivery (+RM {DELIVERY_FEE.toFixed(2)})
                      </button>
                    </div>
                  </div>
                  {method === 'delivery' && (
                    <div className="space-y-2 animate-fadeIn">
                      <label className="text-[10px] font-bold uppercase tracking-widest opacity-50">Delivery Address</label>
                      <textarea 
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="123 Sweet Lane, Kuala Lumpur..."
                        rows={3}
                        className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-[#EBB442] focus:ring-1 focus:ring-[#EBB442] outline-none transition-all resize-none"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-gray-200 py-10 px-6 sm:px-8 bg-gray-50/50">
            <div className="space-y-2 mb-8">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest opacity-60" style={{ color: COLORS.primary }}>
                <p>Subtotal</p>
                <p>RM {totalPrice.toFixed(2)}</p>
              </div>
              {method === 'delivery' && (
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest opacity-60" style={{ color: COLORS.primary }}>
                  <p>Delivery Fee</p>
                  <p>RM {DELIVERY_FEE.toFixed(2)}</p>
                </div>
              )}
              <div className="flex justify-between text-base font-bold uppercase tracking-widest pt-2 border-t border-gray-200" style={{ color: COLORS.primary }}>
                <p>Total</p>
                <p>RM {finalTotal.toFixed(2)}</p>
              </div>
            </div>

            <div className="mt-6">
              {step === 'review' ? (
                <button
                  disabled={items.length === 0}
                  onClick={() => setStep('details')}
                  className="w-full flex justify-center items-center px-6 py-5 border border-transparent rounded-full shadow-xl text-xs font-bold uppercase tracking-[0.3em] text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  Proceed to Details
                </button>
              ) : (
                <button
                  disabled={!isFormValid}
                  onClick={handleCheckout}
                  className="w-full flex justify-center items-center px-6 py-5 border border-transparent rounded-full shadow-xl text-xs font-bold uppercase tracking-[0.3em] text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  Confirm & WhatsApp
                </button>
              )}
            </div>
            <div className="mt-6 flex justify-center text-sm text-center">
              <button
                type="button"
                className="font-bold text-[10px] uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"
                onClick={() => {
                  setIsCartOpen(false);
                  setStep('review');
                }}
              >
                or continue shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;
