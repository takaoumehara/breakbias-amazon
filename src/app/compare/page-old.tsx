'use client';

import { products, type Product } from '@/lib/products';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function ComparePage() {
  const searchParams = useSearchParams();
  const ids = searchParams.get('ids')?.split(',') || [];
  const compareProducts = products.filter(p => ids.includes(p.id));

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isAnswering, setIsAnswering] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const filterOptions = [
    { id: 'durable', label: 'Highly Durable', filter: (p: Product) => p.durabilityScore >= 8 },
    { id: '5stars', label: '5 Stars', filter: (p: Product) => p.rating >= 4.8 },
    { id: 'lowreturn', label: 'Low Return Rate', filter: (p: Product) => p.returnRate < 3.5 },
    { id: 'prime', label: 'Prime', filter: (p: Product) => p.prime },
    { id: 'deals', label: 'Great Deals', filter: (p: Product) => p.originalPrice && ((p.originalPrice - p.price) / p.originalPrice) > 0.15 },
  ];

  const generateAISummary = () => {
    if (compareProducts.length < 2) return '';

    const sortedByPrice = [...compareProducts].sort((a, b) => a.price - b.price);
    const sortedByRating = [...compareProducts].sort((a, b) => b.rating - a.rating);
    const sortedByDurability = [...compareProducts].sort((a, b) => b.durabilityScore - a.durabilityScore);

    const cheapest = sortedByPrice[0];
    const mostExpensive = sortedByPrice[sortedByPrice.length - 1];
    const highestRated = sortedByRating[0];
    const mostDurable = sortedByDurability[0];

    let summary = `Comparing ${compareProducts.length} laptops: `;

    if (cheapest.id === highestRated.id && cheapest.id === mostDurable.id) {
      summary += `The ${cheapest.brand} ${cheapest.name.split('-')[0]} stands out as the best overall value, offering the lowest price ($${cheapest.price.toFixed(2)}), highest rating (${cheapest.rating}★), and best durability score (${cheapest.durabilityScore}/10). `;
    } else {
      summary += `The ${cheapest.brand} offers the best value at $${cheapest.price.toFixed(2)}, while the ${highestRated.brand} has the highest customer rating at ${highestRated.rating}★. `;

      if (mostDurable.id !== highestRated.id) {
        summary += `The ${mostDurable.brand} leads in durability with a ${mostDurable.durabilityScore}/10 score. `;
      }
    }

    const priceDiff = mostExpensive.price - cheapest.price;
    if (priceDiff > 500) {
      summary += `There's a significant $${priceDiff.toFixed(2)} price difference between the lowest and highest priced options. `;
    }

    const macbook = compareProducts.find(p => p.brand === 'Apple');
    if (macbook) {
      summary += `The ${macbook.brand} MacBook Pro offers premium build quality and ecosystem integration but comes at a higher price point. `;
    }

    const gamingLaptop = compareProducts.find(p => p.name.toLowerCase().includes('gaming') || p.name.toLowerCase().includes('rog'));
    if (gamingLaptop) {
      summary += `The ${gamingLaptop.brand} is optimized for gaming with powerful graphics and high refresh rate display. `;
    }

    return summary;
  };

  const handleAskQuestion = () => {
    setIsAnswering(true);
    setTimeout(() => {
      let response = '';

      const q = question.toLowerCase();

      if (q.includes('battery') || q.includes('life')) {
        const bestBattery = [...compareProducts].sort((a, b) =>
          parseInt(b.specs.Battery.match(/\d+/)?.[0] || '0') - parseInt(a.specs.Battery.match(/\d+/)?.[0] || '0')
        )[0];
        response = `The ${bestBattery.brand} ${bestBattery.name.split('-')[0]} offers the best battery life with ${bestBattery.specs.Battery}, making it ideal for all-day use without charging.`;
      } else if (q.includes('gaming') || q.includes('graphics') || q.includes('gpu')) {
        const bestGaming = compareProducts.find(p => p.specs.Graphics.includes('RTX')) || compareProducts[0];
        response = `For gaming, the ${bestGaming.brand} ${bestGaming.name.split('-')[0]} is the best choice with its ${bestGaming.specs.Graphics}, providing excellent performance for modern games and creative workloads.`;
      } else if (q.includes('lightest') || q.includes('portable') || q.includes('weight')) {
        const lightest = [...compareProducts].sort((a, b) =>
          parseFloat(a.specs.Weight.match(/[\d.]+/)?.[0] || '999') - parseFloat(b.specs.Weight.match(/[\d.]+/)?.[0] || '999')
        )[0];
        response = `The ${lightest.brand} ${lightest.name.split('-')[0]} is the lightest at ${lightest.specs.Weight}, making it the most portable option for frequent travelers.`;
      } else if (q.includes('display') || q.includes('screen')) {
        const bestDisplay = compareProducts.find(p => p.specs.Display.includes('OLED') || p.specs.Display.includes('Liquid Retina')) || compareProducts[0];
        response = `The ${bestDisplay.brand} features the best display: ${bestDisplay.specs.Display}, offering exceptional color accuracy and visual quality for content creation and entertainment.`;
      } else if (q.includes('value') || q.includes('budget') || q.includes('cheap')) {
        const bestValue = [...compareProducts].sort((a, b) => (b.rating / b.price * 1000) - (a.rating / a.price * 1000))[0];
        response = `The ${bestValue.brand} ${bestValue.name.split('-')[0]} offers the best value at $${bestValue.price.toFixed(2)} with a ${bestValue.rating}★ rating, giving you excellent performance per dollar spent.`;
      } else if (q.includes('ram') || q.includes('memory')) {
        const mostRAM = [...compareProducts].sort((a, b) =>
          parseInt(b.specs.RAM.match(/\d+/)?.[0] || '0') - parseInt(a.specs.RAM.match(/\d+/)?.[0] || '0')
        )[0];
        response = `The ${mostRAM.brand} ${mostRAM.name.split('-')[0]} has the most RAM with ${mostRAM.specs.RAM}, making it excellent for multitasking, video editing, and running demanding applications.`;
      } else if (q.includes('storage') || q.includes('ssd')) {
        const mostStorage = [...compareProducts].sort((a, b) =>
          parseInt(b.specs.Storage.match(/\d+/)?.[0] || '0') - parseInt(a.specs.Storage.match(/\d+/)?.[0] || '0')
        )[0];
        response = `The ${mostStorage.brand} offers the most storage with ${mostStorage.specs.Storage}, providing ample space for large files, games, and media libraries.`;
      } else if (q.includes('processor') || q.includes('cpu') || q.includes('performance')) {
        const bestCPU = compareProducts.find(p => p.specs.Processor.includes('i9') || p.specs.Processor.includes('M3 Pro')) || compareProducts[0];
        response = `The ${bestCPU.brand} has the most powerful processor: ${bestCPU.specs.Processor}, delivering exceptional performance for intensive tasks like video rendering, 3D modeling, and software development.`;
      } else if (q.includes('durable') || q.includes('reliable') || q.includes('quality')) {
        const mostDurable = [...compareProducts].sort((a, b) => b.durabilityScore - a.durabilityScore)[0];
        response = `The ${mostDurable.brand} ${mostDurable.name.split('-')[0]} has the highest durability score at ${mostDurable.durabilityScore}/10 with only ${mostDurable.returnRate}% return rate, indicating superior build quality and long-term reliability.`;
      } else {
        response = `Based on your question, I recommend comparing these key specs: ${compareProducts.map(p => `${p.brand} (${p.specs.Processor}, ${p.specs.RAM}, $${p.price})`).join(' vs ')}. Each has unique strengths - consider what matters most for your use case.`;
      }

      setAnswer(response);
      setIsAnswering(false);
    }, 800);
  };

  const toggleFilter = (filterId: string) => {
    setActiveFilters(prev =>
      prev.includes(filterId) ? prev.filter(f => f !== filterId) : [...prev, filterId]
    );
  };

  const filteredProducts = activeFilters.length > 0
    ? compareProducts.filter(product =>
        activeFilters.every(filterId => {
          const option = filterOptions.find(f => f.id === filterId);
          return option?.filter(product);
        })
      )
    : compareProducts;

  if (compareProducts.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">No products selected for comparison</h1>
          <Link href="/">
            <Button className="bg-[#FFD814] hover:bg-[#F7CA00] text-black">
              Go back to products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Amazon Header */}
      <header className="bg-[#131921] text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
          <Link href="/" className="text-2xl font-bold">
            <span className="text-white">amazon</span>
          </Link>
          <div className="flex-1" />
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Back to Products
            </Button>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-light mb-2">Compare laptops</h1>
          <p className="text-gray-600">Find the best laptop for your needs</p>
        </div>

        {/* AI Summary Section */}
        <Card className="mb-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-900">AI Summary</h2>
              <p className="text-gray-700 leading-relaxed">{generateAISummary()}</p>
            </div>
          </div>
        </Card>

        {/* Question Input */}
        <Card className="mb-8 p-6 border-2 border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Ask a question about these products</h3>
          <div className="flex gap-3">
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
              placeholder="e.g., Which has the best battery life? Which is best for gaming?"
              className="flex-1"
            />
            <Button
              onClick={handleAskQuestion}
              disabled={!question.trim() || isAnswering}
              className="bg-[#FF9900] hover:bg-[#FA8900] text-white"
            >
              {isAnswering ? 'Thinking...' : 'Ask'}
            </Button>
          </div>
          {answer && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded">
              <div className="flex items-start gap-2">
                <svg className="w-5 h-5 text-green-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <p className="text-gray-800">{answer}</p>
              </div>
            </div>
          )}
        </Card>

        {/* Filter Pills */}
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">FILTER BY</h3>
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => {
              const count = compareProducts.filter(option.filter).length;
              const isActive = activeFilters.includes(option.id);

              return (
                <button
                  key={option.id}
                  onClick={() => toggleFilter(option.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#232f3e] text-white'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {option.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Product Images & Names */}
            <div className="grid gap-4 mb-6" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
              <div /> {/* Empty cell */}
              {filteredProducts.map((product) => (
                <Card key={product.id} className="p-4 text-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded mb-4"
                  />
                  <h3 className="font-semibold mb-2 text-sm leading-tight">{product.brand}</h3>
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">{product.name.split('-')[0]}</p>
                  <div className="text-2xl font-semibold mb-2">${product.price.toFixed(2)}</div>
                  {product.originalPrice && (
                    <div className="text-sm text-gray-500 line-through mb-2">
                      ${product.originalPrice.toFixed(2)}
                    </div>
                  )}
                  <div className="flex items-center justify-center gap-1 mb-3">
                    <div className="flex">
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
                    <span className="text-xs ml-1">{product.rating}</span>
                  </div>
                  <Button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-black text-sm">
                    Add to Cart
                  </Button>
                </Card>
              ))}
            </div>

            {/* Key Specs Comparison */}
            <div className="space-y-1">
              {/* Processor */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Processor</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.Processor}
                  </div>
                ))}
              </div>

              {/* RAM */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">RAM</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.RAM}
                  </div>
                ))}
              </div>

              {/* Storage */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Storage</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.Storage}
                  </div>
                ))}
              </div>

              {/* Display */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Display</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.Display}
                  </div>
                ))}
              </div>

              {/* Graphics */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Graphics</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.Graphics}
                  </div>
                ))}
              </div>

              {/* Battery */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Battery</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.Battery}
                  </div>
                ))}
              </div>

              {/* Weight */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Weight</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.Weight}
                  </div>
                ))}
              </div>

              {/* Ports */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Ports</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3 text-sm">
                    {product.specs.Ports}
                  </div>
                ))}
              </div>

              {/* Durability Score */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Durability Score</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-600"
                          style={{ width: `${product.durabilityScore * 10}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{product.durabilityScore}/10</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Return Rate */}
              <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${filteredProducts.length}, 1fr)` }}>
                <div className="bg-gray-50 p-3 font-semibold text-sm flex items-center">Return Rate</div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 p-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${product.returnRate < 3 ? 'bg-green-600' : product.returnRate < 5 ? 'bg-yellow-600' : 'bg-red-600'}`}
                          style={{ width: `${Math.min(product.returnRate * 10, 100)}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{product.returnRate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
