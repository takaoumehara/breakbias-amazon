'use client';

import { products } from '@/lib/products';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const router = useRouter();

  const toggleProduct = (id: string) => {
    setSelectedProducts(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleCompare = () => {
    if (selectedProducts.length >= 2) {
      router.push(`/compare?ids=${selectedProducts.join(',')}`);
    }
  };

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
          <Link href="/compare?ids=1,2,3">
            <Button variant="outline" className="bg-transparent border-[#febd69] text-[#febd69] hover:bg-[#febd69] hover:text-black">
              Demo Comparison
            </Button>
          </Link>
        </div>
      </header>

      {/* Sub Navigation */}
      <div className="bg-[#232f3e] text-white">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-6 text-sm">
          <button className="hover:underline">All</button>
          <button className="hover:underline">Today's Deals</button>
          <button className="hover:underline">Customer Service</button>
          <button className="hover:underline">Registry</button>
          <button className="hover:underline">Gift Cards</button>
          <button className="hover:underline">Sell</button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="text-sm mb-4">
          <span className="text-gray-600">Electronics › Computers & Accessories › </span>
          <span className="text-[#007185]">Laptops</span>
        </div>

        {/* Results Header with View Toggle */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-normal mb-2">Results</h1>
            <p className="text-sm text-gray-600">
              Check each item to compare. You can compare up to 6 items.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className={viewMode === 'grid' ? 'bg-[#232f3e]' : ''}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              Grid
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? 'bg-[#232f3e]' : ''}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              List
            </Button>
          </div>
        </div>

        {/* Compare Bar */}
        {selectedProducts.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-[#232f3e] text-white shadow-lg z-40">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="font-medium">{selectedProducts.length} items selected</span>
                <Button
                  onClick={() => setSelectedProducts([])}
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white/10"
                  size="sm"
                >
                  Clear
                </Button>
              </div>
              <Button
                onClick={handleCompare}
                disabled={selectedProducts.length < 2}
                className="bg-[#febd69] hover:bg-[#f3a847] text-black font-medium"
              >
                Compare {selectedProducts.length >= 2 ? `(${selectedProducts.length})` : ''}
              </Button>
            </div>
          </div>
        )}

        {/* Product Grid/List View */}
        {viewMode === 'grid' ? (
          // Grid View
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="p-4 hover:shadow-lg transition-shadow border border-gray-200 flex flex-col">
                {/* Checkbox */}
                <div className="flex items-start justify-between mb-3">
                  <Checkbox
                    checked={selectedProducts.includes(product.id)}
                    onCheckedChange={() => toggleProduct(product.id)}
                  />
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1 justify-end">
                    {product.prime && (
                      <Badge className="bg-[#00A8E1] hover:bg-[#0093c7] text-white text-xs">
                        prime
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Image */}
                <Link href={`/product/${product.id}`} className="block mb-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded"
                  />
                </Link>

                {/* Product Info */}
                <div className="flex-1 flex flex-col">
                  <Link href={`/product/${product.id}`} className="block group mb-2">
                    <h2 className="text-sm text-[#007185] group-hover:text-[#C7511F] group-hover:underline line-clamp-2">
                      {product.name}
                    </h2>
                  </Link>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-[#FFA41C]' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-gray-600">
                      ({product.reviewCount.toLocaleString()})
                    </span>
                  </div>

                  {/* Quality Badges */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.rating >= 4.7 && (
                      <Badge className="bg-[#C7511F] hover:bg-[#a64316] text-white text-xs">
                        Amazon's Choice
                      </Badge>
                    )}
                    {product.durabilityScore >= 8.5 && (
                      <Badge variant="outline" className="border-green-600 text-green-700 text-xs">
                        Highly Durable
                      </Badge>
                    )}
                    {product.returnRate < 3 && (
                      <Badge variant="outline" className="border-blue-600 text-blue-700 text-xs">
                        Low Return Rate
                      </Badge>
                    )}
                  </div>

                  {/* Price */}
                  <div className="mb-3 mt-auto">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm align-super">$</span>
                      <span className="text-2xl font-normal">{Math.floor(product.price)}</span>
                      <span className="text-sm align-super">{(product.price % 1).toFixed(2).slice(1)}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-600 line-through ml-2">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                    {product.prime && (
                      <p className="text-xs text-gray-600 mt-1">
                        FREE delivery <span className="font-semibold">Tomorrow</span>
                      </p>
                    )}
                  </div>

                  {/* Stock */}
                  {product.inStock && (
                    <p className="text-xs text-green-700 mb-2">In Stock</p>
                  )}

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black text-sm h-9">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          // List View (existing layout)
          <div className="grid grid-cols-1 gap-4">
            {products.map((product) => (
              <Card key={product.id} className="p-4 hover:shadow-md transition-shadow border border-gray-200">
                <div className="flex gap-4">
                  {/* Checkbox */}
                  <div className="flex items-start pt-1">
                    <Checkbox
                      checked={selectedProducts.includes(product.id)}
                      onCheckedChange={() => toggleProduct(product.id)}
                    />
                  </div>

                  {/* Image */}
                  <Link href={`/product/${product.id}`} className="flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-48 h-48 object-cover rounded"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1">
                    <Link href={`/product/${product.id}`} className="block group">
                      <h2 className="text-lg text-[#007185] group-hover:text-[#C7511F] group-hover:underline mb-1">
                        {product.name}
                      </h2>
                    </Link>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-[#FFA41C]' : 'text-gray-300'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm text-[#007185] hover:underline cursor-pointer">
                        {product.reviewCount.toLocaleString()}
                      </span>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {product.prime && (
                        <Badge className="bg-[#00A8E1] hover:bg-[#0093c7] text-white">
                          prime
                        </Badge>
                      )}
                      {product.rating >= 4.7 && (
                        <Badge className="bg-[#C7511F] hover:bg-[#a64316] text-white">
                          Amazon's Choice
                        </Badge>
                      )}
                      {product.durabilityScore >= 8.5 && (
                        <Badge variant="outline" className="border-green-600 text-green-700">
                          Highly Durable
                        </Badge>
                      )}
                      {product.returnRate < 3 && (
                        <Badge variant="outline" className="border-blue-600 text-blue-700">
                          Low Return Rate
                        </Badge>
                      )}
                    </div>

                    {/* Price */}
                    <div className="mb-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm align-super">$</span>
                        <span className="text-3xl font-normal">{Math.floor(product.price)}</span>
                        <span className="text-sm align-super">{(product.price % 1).toFixed(2).slice(1)}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-600 line-through ml-2">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      {product.prime && (
                        <p className="text-sm text-gray-600 mt-1">
                          FREE delivery <span className="font-semibold">Tomorrow</span>
                        </p>
                      )}
                    </div>

                    {/* Features */}
                    <ul className="text-sm space-y-1 mb-3">
                      {product.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="text-gray-700">{feature}</li>
                      ))}
                    </ul>

                    {/* Stock */}
                    {product.inStock && (
                      <p className="text-sm text-green-700 mb-2">In Stock</p>
                    )}
                  </div>

                  {/* Right Side - Add to Cart */}
                  <div className="flex-shrink-0 w-48">
                    <div className="border border-gray-300 rounded p-3">
                      <div className="text-2xl font-normal mb-1">
                        ${product.price.toFixed(2)}
                      </div>
                      {product.prime && (
                        <div className="text-xs text-gray-600 mb-2">
                          FREE delivery <span className="font-semibold">Tomorrow</span>
                        </div>
                      )}
                      <Button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black rounded-full mb-2">
                        Add to Cart
                      </Button>
                      <Button className="w-full bg-[#FFA41C] hover:bg-[#FA8900] text-black rounded-full">
                        Buy Now
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
