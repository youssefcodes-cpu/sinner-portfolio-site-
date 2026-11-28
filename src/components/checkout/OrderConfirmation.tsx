import React from 'react';
import { Order } from '../../types';
import { formatCents } from '../../lib/money';

interface OrderConfirmationProps {
  order: Order;
  onContinueShopping: () => void;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  order,
  onContinueShopping,
}) => {
  return (
    <div className="w-full min-h-[70vh] py-16 sm:py-24 px-[2.8vw] bg-white">
      <div className="max-w-[640px] mx-auto space-y-10">
        {/* Checkmark & Headline */}
        <div className="space-y-4 text-center sm:text-left">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-black text-white rounded-full">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <polyline
                points="20 6 9 17 4 12"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#58acad]">
              Order Confirmed · {order.orderNumber}
            </p>
            <h1 className="text-3xl sm:text-4xl font-sans font-normal tracking-tight text-black">
              Thank you for your order
            </h1>
            <p className="text-sm font-sans font-light text-neutral-600 leading-relaxed pt-1">
              We have received your order and are preparing it for shipment. A confirmation
              and tracking summary have been sent to{' '}
              <strong className="font-normal text-black">{order.customerEmail}</strong>.
            </p>
          </div>
        </div>

        {/* Order Details Card */}
        <div className="border border-black/10 p-6 sm:p-8 space-y-6 bg-neutral-50/50">
          {/* Shipping Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-sans">
            <div>
              <h4 className="uppercase tracking-widest text-[10.5px] font-medium text-black mb-2">
                Shipping Address
              </h4>
              <p className="text-neutral-700 font-light leading-relaxed">
                {order.shippingAddress.fullName}
                <br />
                {order.shippingAddress.streetAddress}
                <br />
                {order.shippingAddress.city}
                {order.shippingAddress.state ? `, ${order.shippingAddress.state}` : ''}{' '}
                {order.shippingAddress.postalCode}
                <br />
                {order.shippingAddress.country}
              </p>
            </div>

            <div>
              <h4 className="uppercase tracking-widest text-[10.5px] font-medium text-black mb-2">
                Shipping Method
              </h4>
              <p className="text-neutral-700 font-light leading-relaxed">
                {order.shippingMethod.name}
                <br />
                <span className="text-neutral-500">{order.shippingMethod.description}</span>
              </p>
            </div>
          </div>

          {/* Items Summary */}
          <div className="border-t border-black/10 pt-4 space-y-3">
            <h4 className="uppercase tracking-widest text-[10.5px] font-medium text-black mb-3">
              Items Ordered
            </h4>
            {order.items.map((item, idx) => {
              const itemTotalCents = Math.round(item.product.price * 100) * item.quantity;
              return (
                <div
                  key={`${item.product.id}-${item.size}-${idx}`}
                  className="flex items-center justify-between text-xs font-sans"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-10 h-12 object-cover border border-black/5"
                    />
                    <div>
                      <p className="font-normal uppercase text-black">{item.product.name}</p>
                      <p className="text-[10px] text-neutral-500 font-light">
                        {item.size ? `Size: ${item.size} · ` : ''}Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-normal text-black">{formatCents(itemTotalCents)}</span>
                </div>
              );
            })}
          </div>

          {/* Total Paid */}
          <div className="border-t border-black/10 pt-4 flex items-center justify-between text-sm font-sans">
            <span className="uppercase tracking-wider font-normal">Total Paid</span>
            <span className="font-medium text-base text-black">{formatCents(order.totalCents)}</span>
          </div>
        </div>

        {/* CTA */}
        <div>
          <button
            type="button"
            onClick={onContinueShopping}
            className="w-full sm:w-auto px-8 h-12 bg-black text-white hover:bg-neutral-800 transition-colors text-xs font-medium tracking-[0.15em] uppercase cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
