'use client';

import { products } from '@/lib/products';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function ProductDetail() {
  const params = useParams();
  const product = products.find(p => p.id === params.id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Amazon Header */}
      <header className="bg-[#131921] text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
          <Link href="/" className="text-2xl font-bold">
            <span className="text-white">amazon</span>
          </Link>
          <div className="flex-1 flex items-center">
            <input
              type="text"
              placeholder="Search Amazon"
              className="flex-1 px-4 py-2 rounded-l text-black"
            />
            <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 py-2 rounded-r">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="text-sm mb-6">
          <Link href="/" className="text-[#007185] hover:underline">Electronics</Link>
          <span className="mx-2">›</span>
          <Link href="/" className="text-[#007185] hover:underline">Laptops</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-600">{product.brand}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Images */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="mb-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full rounded border border-gray-300"
                />
              </div>
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-16 border-2 rounded ${
                      selectedImage === idx ? 'border-[#C7511F]' : 'border-gray-300'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover rounded" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Middle - Details */}
          <div className="lg:col-span-1">
            <h1 className="text-2xl font-normal mb-2">{product.name}</h1>

            <div className="text-sm mb-4">
              <span className="text-[#007185] hover:underline cursor-pointer">
                Visit the {product.brand} Store
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4 border-b pb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-[#FFA41C]' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating} out of 5</span>
              <span className="text-sm text-[#007185] hover:underline cursor-pointer">
                {product.reviewCount.toLocaleString()} ratings
              </span>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {product.prime && (
                <Badge className="bg-[#00A8E1] text-white text-base px-3 py-1">prime</Badge>
              )}
              {product.rating >= 4.7 && (
                <Badge className="bg-[#C7511F] text-white text-base px-3 py-1">Amazon's Choice</Badge>
              )}
            </div>

            {/* Price */}
            <div className="mb-6 border-b pb-6">
              {product.originalPrice && (
                <div className="text-sm mb-1">
                  <span className="text-gray-600">List Price: </span>
                  <span className="line-through">${product.originalPrice.toFixed(2)}</span>
                </div>
              )}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-sm text-[#CC0C39]">
                  -{Math.round(((product.originalPrice || product.price) - product.price) / (product.originalPrice || product.price) * 100)}%
                </span>
                <span className="text-sm align-super">$</span>
                <span className="text-3xl font-normal">{Math.floor(product.price)}</span>
                <span className="text-sm align-super">{(product.price % 1).toFixed(2).slice(1)}</span>
              </div>
              {product.prime && (
                <p className="text-sm">
                  FREE delivery <span className="font-semibold">Tomorrow</span>
                </p>
              )}
            </div>

            {/* About */}
            <div className="mb-6">
              <h2 className="font-semibold mb-3">About this item</h2>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="text-sm flex gap-2">
                    <span className="text-gray-600">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Specs */}
            <div className="mb-6 border-t pt-6">
              <h2 className="font-semibold mb-3">Technical Specifications</h2>
              <div className="space-y-2">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-3 gap-4 text-sm">
                    <div className="font-medium text-gray-700">{key}</div>
                    <div className="col-span-2">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality Indicators */}
            <div className="border-t pt-6">
              <h2 className="font-semibold mb-3">Quality Indicators</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Durability Score</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-600"
                        style={{ width: `${product.durabilityScore * 10}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{product.durabilityScore}/10</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Return Rate</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600"
                        style={{ width: `${Math.min(product.returnRate * 10, 100)}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium">{product.returnRate}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Buy Box */}
          <div className="lg:col-span-1">
            <Card className="p-4 border border-gray-300 rounded sticky top-24">
              <div className="mb-4">
                <div className="text-3xl font-normal mb-2">
                  ${product.price.toFixed(2)}
                </div>
                {product.prime && (
                  <div className="text-sm mb-2">
                    FREE delivery <span className="font-semibold">Tomorrow</span>
                  </div>
                )}
                <div className="text-sm text-green-700 font-medium mb-1">
                  In Stock
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="text-sm">
                  <span className="font-medium">Brand:</span> {product.brand}
                </div>
                <div className="text-sm">
                  <span className="font-medium">Model:</span> {product.name.split('-')[0]}
                </div>
              </div>

              <Button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black rounded-full mb-2 h-10">
                Add to Cart
              </Button>
              <Button className="w-full bg-[#FFA41C] hover:bg-[#FA8900] text-black rounded-full h-10">
                Buy Now
              </Button>

              <div className="mt-4 pt-4 border-t text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Ships from</span>
                  <span>Amazon.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sold by</span>
                  <span>Amazon.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Returns</span>
                  <span className="text-[#007185] hover:underline cursor-pointer">
                    30-day refund
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment</span>
                  <span className="text-[#007185] hover:underline cursor-pointer">
                    Secure transaction
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <Button variant="outline" className="w-full rounded-full h-10">
                  Add to List
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
