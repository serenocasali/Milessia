'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    email: '',
    // Step 2
    zipCode: '',
    civility: 'Mr.',
    firstName: '',
    lastName: '',
    country: 'Switzerland',
    address: '',
    phone: '',
    phonePrefix: '+41',
    // Step 3
    paymentMethod: 'card',
  });

  const [showGiftOption, setShowGiftOption] = useState(false);

  const cartItems = [
    {
      id: '1',
      name: 'MONSTERA DELICIOSA',
      price: 450,
      quantity: 1,
      size: 'Medium',
    }
  ];

  const subtotal = 450;
  const shipping = 0;
  const total = subtotal + shipping;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    console.log('Order:', formData);
    alert('Order placed!');
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* Breadcrumb */}
      <div className="bg-white border-b border-black px-6 py-3">
        <nav className="text-xs uppercase tracking-wider text-black max-w-7xl mx-auto">
          <Link href="/" className="hover:opacity-60">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/cart" className="hover:opacity-60">Cart</Link>
          <span className="mx-2">/</span>
          <span className="font-medium">Checkout</span>
        </nav>
      </div>

      {/* Page Title */}
      <div className="bg-white text-center py-12 border-b border-black">
        <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-[0.2em] text-black">
          CHECKOUT
        </h1>
      </div>

      {/* Step Indicators - wie Balenciaga */}
      <div className="border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="space-y-2">
            {/* Step 1 */}
            <div className={`text-center py-4 border-b ${currentStep === 1 ? 'border-black' : 'border-gray-200'}`}>
              <h2 className={`text-lg font-bold uppercase tracking-wider ${currentStep === 1 ? 'text-black' : 'text-gray-400'}`}>
                1. EMAIL
              </h2>
            </div>
            
            {/* Step 2 */}
            <div className={`text-center py-4 border-b ${currentStep === 2 ? 'border-black' : 'border-gray-200'}`}>
              <h2 className={`text-lg font-bold uppercase tracking-wider ${currentStep === 2 ? 'text-black' : 'text-gray-400'}`}>
                2. SHIPPING
              </h2>
            </div>
            
            {/* Step 3 */}
            <div className={`text-center py-4 border-b ${currentStep === 3 ? 'border-black' : 'border-gray-200'}`}>
              <h2 className={`text-lg font-bold uppercase tracking-wider ${currentStep === 3 ? 'text-black' : 'text-gray-400'}`}>
                3. PAYMENT
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <form onSubmit={handleNextStep}>

          {/* ===== STEP 1: EMAIL ===== */}
          {currentStep === 1 && (
            <div className="max-w-2xl mx-auto space-y-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-4">1. EMAIL</h2>
                <p className="text-sm text-gray-700">
                  Please enter your email address to log in or checkout as guest. 
                  If you would like to create an account, you will be able to do it later.
                </p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Email Address *
                  <span className="float-right">*required</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="E-Mail"
                  className="w-full border border-black p-4 text-base focus:outline-none focus:ring-2 focus:ring-black"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
              >
                CONTINUE
              </button>

              <div className="relative py-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-600">OR</span>
                </div>
              </div>

              <button
                type="button"
                className="w-full border-2 border-black py-4 text-sm font-bold uppercase tracking-[0.15em] hover:bg-gray-50 transition-colors flex items-center justify-center gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                LOGIN WITH GOOGLE
              </button>
            </div>
          )}

          {/* ===== STEP 2: SHIPPING ===== */}
          {currentStep === 2 && (
            <div className="max-w-2xl mx-auto space-y-8">
              
              {/* Email Confirmation */}
              <div className="pb-6 border-b border-black">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">✓ EMAIL</p>
                    <p className="text-sm">Your order confirmation will be sent to:</p>
                    <p className="text-sm font-medium">{formData.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="text-sm underline hover:opacity-60"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-center mb-8">2. SHIPPING</h2>
                
                <div className="space-y-6">
                  {/* Country & ZIP */}
                  <div>
                    <p className="text-sm mb-4">
                      Shipping country/region: <strong>Switzerland</strong>. 
                      <button type="button" className="underline ml-2 hover:opacity-60">Edit</button>
                    </p>
                    
                    <label className="block text-sm text-gray-600 mb-2">
                      ZIP code *
                      <span className="float-right">*required</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.zipCode}
                      onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                      className="w-full border border-black p-4 text-base focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>

                  {formData.zipCode && (
                    <>
                      {/* Continue to Delivery Button */}
                      <button
                        type="button"
                        onClick={() => {/* Show delivery options */}}
                        className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
                      >
                        CONTINUE TO DELIVERY
                      </button>

                      {/* Shipping Options */}
                      <div className="pt-6 border-t border-black">
                        <h3 className="text-base font-bold uppercase mb-4">SHIPPING OPTIONS</h3>
                        
                        <div className="border border-black p-4 bg-gray-50">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className="w-5 h-5 rounded-full border-2 border-black flex items-center justify-center">
                                <div className="w-3 h-3 rounded-full bg-black"></div>
                              </div>
                              <span className="font-medium">Express shipping</span>
                            </div>
                            <span className="font-medium">Free</span>
                          </div>
                          <div className="ml-8 bg-gray-200 px-4 py-2">
                            <p className="text-sm">Guaranteed delivery by: 19/11/2025</p>
                          </div>
                        </div>
                      </div>

                      {/* Delivery Information */}
                      <div className="pt-6 border-t border-black">
                        <h3 className="text-base font-bold uppercase mb-4">DELIVERY INFORMATION</h3>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              Civility *
                              <span className="float-right">*required</span>
                            </label>
                            <select
                              required
                              value={formData.civility}
                              onChange={(e) => setFormData({...formData, civility: e.target.value})}
                              className="w-full border border-black p-4 text-base focus:outline-none"
                            >
                              <option>Mr.</option>
                              <option>Ms.</option>
                              <option>Mx.</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              First Name *
                              <span className="float-right">*required</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.firstName}
                              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                              className="w-full border border-black p-4 text-base focus:outline-none focus:ring-2 focus:ring-black"
                            />
                          </div>

                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              Last Name *
                              <span className="float-right">*required</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={formData.lastName}
                              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                              className="w-full border border-black p-4 text-base focus:outline-none focus:ring-2 focus:ring-black"
                            />
                          </div>

                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              Region / Country *
                              <span className="float-right">*required</span>
                            </label>
                            <select
                              required
                              value={formData.country}
                              onChange={(e) => setFormData({...formData, country: e.target.value})}
                              className="w-full border border-black p-4 text-base focus:outline-none"
                            >
                              <option>Switzerland</option>
                              <option>Germany</option>
                              <option>Austria</option>
                              <option>France</option>
                            </select>
                          </div>

                          {/* Address Finder */}
                          <div>
                            <label className="block text-sm text-gray-600 mb-2">
                              Address finder
                            </label>
                            <div className="relative">
                              <input
                                type="text"
                                placeholder="Start Typing The First Line Of Your Address"
                                className="w-full border border-black p-4 pl-12 text-base focus:outline-none focus:ring-2 focus:ring-black"
                              />
                              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                              </svg>
                              <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-sm uppercase hover:opacity-60">
                                CLEAR
                              </button>
                            </div>
                            <button type="button" className="text-sm underline mt-2 hover:opacity-60">
                              Or enter address manually
                            </button>
                          </div>

                          {/* Phone */}
                          <div className="grid grid-cols-3 gap-4">
                            <div>
                              <label className="block text-sm text-gray-600 mb-2">Prefix *</label>
                              <select
                                value={formData.phonePrefix}
                                onChange={(e) => setFormData({...formData, phonePrefix: e.target.value})}
                                className="w-full border border-black p-4 text-base"
                              >
                                <option>+41</option>
                                <option>+49</option>
                                <option>+43</option>
                                <option>+33</option>
                              </select>
                            </div>
                            <div className="col-span-2">
                              <label className="block text-sm text-gray-600 mb-2">
                                Mobile phone number *
                                <span className="float-right">*required</span>
                              </label>
                              <input
                                type="tel"
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                className="w-full border border-black p-4 text-base focus:outline-none focus:ring-2 focus:ring-black"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Signature Packaging */}
                      <div className="pt-6 border-t border-black">
                        <h3 className="text-base font-bold uppercase mb-4">MILESSIA SIGNATURE PACKAGING</h3>
                        
                        <div className="flex gap-6 mb-4">
                          <div className="w-32 h-24 bg-gray-200 flex-shrink-0"></div>
                          <div>
                            <p className="text-sm mb-4">
                              Orders arrive in signature grey packaging that ensures 
                              product safety and provides optional storage, marked 
                              with a centered logo.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            id="gift"
                            checked={showGiftOption}
                            onChange={(e) => setShowGiftOption(e.target.checked)}
                            className="mt-1 w-4 h-4 border-2 border-black"
                          />
                          <label htmlFor="gift" className="text-sm flex items-center gap-3">
                            <span>Buying a gift? Add a ribbon a personalised gift message</span>
                            <div className="w-20 h-16 bg-gray-200 flex-shrink-0"></div>
                          </label>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
                      >
                        SAVE AND CONTINUE
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===== STEP 3: PAYMENT ===== */}
          {currentStep === 3 && (
            <div className="max-w-2xl mx-auto space-y-8">
              
              {/* Previous Steps Summary */}
              <div className="space-y-4 pb-6 border-b border-black">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">✓ EMAIL</p>
                    <p className="text-sm font-medium">{formData.email}</p>
                  </div>
                  <button type="button" onClick={() => setCurrentStep(1)} className="text-sm underline hover:opacity-60">Edit</button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">✓ SHIPPING</p>
                    <p className="text-sm font-medium">
                      {formData.firstName} {formData.lastName}, {formData.zipCode}
                    </p>
                  </div>
                  <button type="button" onClick={() => setCurrentStep(2)} className="text-sm underline hover:opacity-60">Edit</button>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-center mb-8">3. PAYMENT</h2>
                
                <div className="space-y-4">
                  {/* Kreditkarte */}
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, paymentMethod: 'card'})}
                    className={`w-full p-4 border-2 transition-colors text-left ${
                      formData.paymentMethod === 'card' ? 'border-black bg-gray-50' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border-2 ${
                          formData.paymentMethod === 'card' ? 'border-black' : 'border-gray-300'
                        }`}>
                          {formData.paymentMethod === 'card' && <div className="w-full h-full rounded-full bg-black scale-50"></div>}
                        </div>
                        <span className="text-sm font-bold">KREDITKARTE</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-xs px-2 py-1 bg-gray-200">VISA</span>
                        <span className="text-xs px-2 py-1 bg-gray-200">MC</span>
                      </div>
                    </div>
                  </button>

                  {/* PayPal */}
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, paymentMethod: 'paypal'})}
                    className={`w-full p-4 border-2 transition-colors text-left ${
                      formData.paymentMethod === 'paypal' ? 'border-black bg-gray-50' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        formData.paymentMethod === 'paypal' ? 'border-black' : 'border-gray-300'
                      }`}>
                        {formData.paymentMethod === 'paypal' && <div className="w-full h-full rounded-full bg-black scale-50"></div>}
                      </div>
                      <span className="text-sm font-bold">PAYPAL</span>
                    </div>
                  </button>

                  {/* TWINT */}
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, paymentMethod: 'twint'})}
                    className={`w-full p-4 border-2 transition-colors text-left ${
                      formData.paymentMethod === 'twint' ? 'border-black bg-gray-50' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        formData.paymentMethod === 'twint' ? 'border-black' : 'border-gray-300'
                      }`}>
                        {formData.paymentMethod === 'twint' && <div className="w-full h-full rounded-full bg-black scale-50"></div>}
                      </div>
                      <span className="text-sm font-bold">TWINT</span>
                    </div>
                  </button>

                  {/* Rechnung */}
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, paymentMethod: 'invoice'})}
                    className={`w-full p-4 border-2 transition-colors text-left ${
                      formData.paymentMethod === 'invoice' ? 'border-black bg-gray-50' : 'border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 ${
                        formData.paymentMethod === 'invoice' ? 'border-black' : 'border-gray-300'
                      }`}>
                        {formData.paymentMethod === 'invoice' && <div className="w-full h-full rounded-full bg-black scale-50"></div>}
                      </div>
                      <span className="text-sm font-bold">RECHNUNG</span>
                    </div>
                    <p className="text-xs text-gray-600 ml-8 mt-1">Zahlung innert 30 Tagen</p>
                  </button>
                </div>

                {/* Order Summary */}
                <div className="mt-8 pt-8 border-t border-black">
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>CHF {subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>FREE</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-3 border-t border-black">
                      <span>TOTAL</span>
                      <span>CHF {total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-black text-white py-4 text-sm font-bold uppercase tracking-[0.15em] hover:bg-gray-800 transition-colors"
                  >
                    PLACE ORDER
                  </button>

                  <p className="text-xs text-gray-600 text-center mt-4">
                    By placing your order, you agree to our Terms & Conditions
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Back Button */}
          {currentStep > 1 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-sm uppercase tracking-wider underline hover:opacity-60"
              >
                ← BACK
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
