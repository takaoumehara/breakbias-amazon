'use client';

import { products, type Product } from '@/lib/products';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';

// Spec categories
const specCategories = {
  performance: { label: 'Performance', icon: '⚡', specs: ['Processor', 'RAM', 'Storage', 'Graphics'] },
  display: { label: 'Display', icon: '🖥️', specs: ['Display'] },
  mobility: { label: 'Mobility', icon: '🎒', specs: ['Battery', 'Weight'] },
  connectivity: { label: 'Connectivity', icon: '🔌', specs: ['Ports', 'Wireless'] }
};

const specExplanations: { [key: string]: string } = {
  'Processor': 'The CPU is your laptop\'s brain. More cores = better multitasking. Higher GHz = faster single tasks.',
  'RAM': '16GB: good for most. 32GB+: ideal for creators & developers. More RAM = smoother multitasking.',
  'Storage': 'SSD speed matters! 512GB works for most. 1TB+ for media creators. NVMe is fastest.',
  'Graphics': 'Integrated (Intel/Apple): daily tasks. Dedicated (RTX): gaming & video editing.',
  'Display': 'OLED = best contrast. High refresh = smooth gaming. Color accuracy matters for creative work.',
  'Battery': 'Wh = capacity. Actual life varies by usage. Lighter tasks = longer battery.',
  'Weight': 'Under 3 lbs = ultraportable. 4-5 lbs = standard. Over 5 lbs = desktop replacement.',
  'Ports': 'Thunderbolt 4 = fastest data + charging. More ports = fewer dongles needed.',
  'Wireless': 'Wi-Fi 6E = faster speeds. Better in crowded areas. Bluetooth 5.2+ = improved range.'
};

const MAX_PRODUCTS = 4; // Limit to 4 for better UX

// Helper to get column widths based on setting and product count
const getColumnWidths = (mode: 'compact' | 'normal' | 'wide', productCount: number) => {
  const widths = {
    compact: { label: '140px', product: '200px' },
    normal: { label: '180px', product: '260px' },
    wide: { label: '220px', product: '320px' }
  };

  // Auto-adjust for 4 products in compact mode
  if (productCount >= 4 && mode === 'compact') {
    return { label: '120px', product: '180px' };
  }

  return widths[mode];
};

export default function ComparePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const ids = searchParams.get('ids')?.split(',') || [];
  const [selectedIds, setSelectedIds] = useState<string[]>(ids.slice(0, MAX_PRODUCTS));
  const [availableProducts, setAvailableProducts] = useState<Product[]>([]);
  const [showManageSheet, setShowManageSheet] = useState(false);
  const [compactView, setCompactView] = useState(false);

  const compareProducts = products.filter(p => selectedIds.includes(p.id));

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isAnswering, setIsAnswering] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [userPriority, setUserPriority] = useState('');
  const [prioritySummary, setPrioritySummary] = useState('');
  const [priorityDetails, setPriorityDetails] = useState<{product: Product, score: number, reasons: string[]}[]>([]);
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [columnWidth, setColumnWidth] = useState<'compact' | 'normal' | 'wide'>('normal');

  useEffect(() => {
    setAvailableProducts(products.filter(p => !selectedIds.includes(p.id)));
  }, [selectedIds]);

  const filterOptions = [
    { id: 'durable', label: 'Highly Durable', filter: (p: Product) => p.durabilityScore >= 8 },
    { id: '5stars', label: '5 Stars', filter: (p: Product) => p.rating >= 4.8 },
    { id: 'lowreturn', label: 'Low Return Rate', filter: (p: Product) => p.returnRate < 3.5 },
    { id: 'prime', label: 'Prime', filter: (p: Product) => p.prime },
    { id: 'deals', label: 'Great Deals', filter: (p: Product) => p.originalPrice && ((p.originalPrice - p.price) / p.originalPrice) > 0.15 },
  ];

  const addProduct = (productId: string) => {
    if (selectedIds.length >= MAX_PRODUCTS) {
      alert(`Maximum ${MAX_PRODUCTS} products can be compared`);
      return;
    }
    const newIds = [...selectedIds, productId];
    setSelectedIds(newIds);
    router.push(`/compare?ids=${newIds.join(',')}`);
  };

  const removeProduct = (productId: string) => {
    if (selectedIds.length <= 2) {
      alert('Minimum 2 products required');
      return;
    }
    const newIds = selectedIds.filter(id => id !== productId);
    setSelectedIds(newIds);
    router.push(`/compare?ids=${newIds.join(',')}`);
  };

  const swapProduct = (oldId: string, newId: string) => {
    const newIds = selectedIds.map(id => id === oldId ? newId : id);
    setSelectedIds(newIds);
    router.push(`/compare?ids=${newIds.join(',')}`);
    setShowManageSheet(false);
  };

  const generateAISummary = () => {
    if (compareProducts.length < 2) return '';
    const sorted = {
      price: [...compareProducts].sort((a, b) => a.price - b.price),
      rating: [...compareProducts].sort((a, b) => b.rating - a.rating),
      durability: [...compareProducts].sort((a, b) => b.durabilityScore - a.durabilityScore)
    };

    const cheapest = sorted.price[0];
    const highest = sorted.rating[0];
    const durable = sorted.durability[0];

    return `Among all ${compareProducts.length} products, the most affordable is ${cheapest.brand} ($${cheapest.price.toFixed(2)}), highest rated is ${highest.brand} (${highest.rating} stars), and most durable is ${durable.brand} (${durable.durabilityScore}/10).`;
  };

  const handleSetPriority = () => {
    if (!userPriority.trim()) return;

    const p = userPriority.toLowerCase();
    const scoredProducts = compareProducts.map(product => {
      let score = 0;
      const reasons: string[] = [];

      // Video editing / Creative work scoring
      if (p.includes('video') || p.includes('creative') || p.includes('editing')) {
        if (product.specs.RAM.includes('32GB')) {
          score += 30;
          reasons.push('✓ 32GB RAM handles 4K video editing smoothly');
        } else if (product.specs.RAM.includes('16GB')) {
          score += 15;
          reasons.push('~ 16GB RAM works for 1080p editing but may struggle with 4K');
        }
        if (product.specs.Graphics.includes('RTX') || product.specs.Graphics.includes('GPU')) {
          score += 25;
          reasons.push('✓ Dedicated GPU accelerates video rendering significantly');
        }
        if (product.specs.Display?.includes('OLED') || product.specs.Display?.includes('DCI-P3') || product.specs.Display?.includes('100%')) {
          score += 15;
          reasons.push('✓ High color accuracy display (99-100% DCI-P3) for professional work');
        }
      }

      // Portability scoring
      if (p.includes('travel') || p.includes('portable') || p.includes('light')) {
        const weight = parseFloat(product.specs.Weight.match(/[\d.]+/)?.[0] || '5');
        if (weight < 3) {
          score += 40;
          reasons.push(`✓ Ultra-portable at ${product.specs.Weight} - easy to carry all day`);
        } else if (weight < 4) {
          score += 25;
          reasons.push(`✓ Lightweight at ${product.specs.Weight} - good for travel`);
        } else {
          score += 10;
          reasons.push(`~ Weighs ${product.specs.Weight} - manageable but not ultraportable`);
        }

        const batteryWh = parseInt(product.specs.Battery.match(/\d+/)?.[0] || '0');
        if (batteryWh >= 90) {
          score += 20;
          reasons.push('✓ Large battery (90Wh+) provides all-day usage without charging');
        } else if (batteryWh >= 70) {
          score += 10;
          reasons.push('✓ Good battery life for 6-8 hours of work');
        }
      }

      // Gaming scoring
      if (p.includes('gaming') || p.includes('game')) {
        if (product.specs.Graphics.includes('RTX 4070') || product.specs.Graphics.includes('RTX 4080')) {
          score += 45;
          reasons.push('✓ RTX 4070/4080 runs AAA games at high settings 1440p+');
        } else if (product.specs.Graphics.includes('RTX')) {
          score += 30;
          reasons.push('✓ Dedicated RTX GPU handles modern games well');
        } else {
          reasons.push('✗ Integrated graphics - limited to casual/older games only');
        }

        if (product.specs.Display?.includes('240Hz') || product.specs.Display?.includes('165Hz')) {
          score += 20;
          reasons.push('✓ High refresh rate (165Hz+) for smooth competitive gaming');
        } else if (product.specs.Display?.includes('120Hz')) {
          score += 10;
          reasons.push('✓ 120Hz display good for gaming');
        }

        if (product.specs.RAM.includes('32GB')) {
          score += 15;
          reasons.push('✓ 32GB RAM future-proofs for upcoming demanding games');
        }
      }

      // Budget scoring
      if (p.includes('budget') || p.includes('cheap') || p.includes('affordable')) {
        const savings = 3000 - product.price;
        score += savings / 20;
        if (product.price < 1000) {
          reasons.push(`✓ Excellent value at ${product.price} - saves significant money`);
        } else if (product.price < 1500) {
          reasons.push(`✓ Good mid-range pricing at ${product.price}`);
        } else {
          reasons.push(`~ Premium pricing at ${product.price} - invest in quality & longevity`);
        }

        if (product.durabilityScore >= 8.5) {
          score += 10;
          reasons.push('✓ High durability score means better long-term value');
        }
      }

      // Battery life priority
      if (p.includes('battery') || p.includes('long battery')) {
        const batteryWh = parseInt(product.specs.Battery.match(/\d+/)?.[0] || '0');
        if (batteryWh >= 90) {
          score += 40;
          reasons.push(`✓ Exceptional ${batteryWh}Wh battery - up to 16-22 hours typical use`);
        } else if (batteryWh >= 70) {
          score += 25;
          reasons.push(`✓ ${batteryWh}Wh battery provides 10-14 hours for productivity tasks`);
        } else {
          reasons.push(`~ ${batteryWh}Wh battery - expect 6-8 hours, carry charger for full day`);
        }
      }

      // Universal quality factors
      score += product.rating * 10;
      score += product.durabilityScore * 5;

      if (product.rating >= 4.8) {
        reasons.push(`✓ Excellent customer rating (${product.rating}/5.0) with ${product.reviewCount.toLocaleString()} reviews`);
      }

      if (product.returnRate < 3) {
        reasons.push(`✓ Very low return rate (${product.returnRate}%) indicates high satisfaction`);
      }

      return { product, score, reasons };
    });

    const sorted = scoredProducts.sort((a, b) => b.score - a.score);
    const best = sorted[0];

    setPriorityDetails(sorted);
    setPrioritySummary(`For "${userPriority}", the best match is <strong class="text-amber-700">${best.product.brand} ${best.product.name.split('-')[0]}</strong>.`);
  };

  const handleAskQuestion = () => {
    setIsAnswering(true);
    setTimeout(() => {
      const q = question.toLowerCase();
      let response = '';

      if (q.includes('battery') || q.includes('life')) {
        const best = [...compareProducts].sort((a, b) =>
          parseInt(b.specs.Battery.match(/\d+/)?.[0] || '0') - parseInt(a.specs.Battery.match(/\d+/)?.[0] || '0')
        )[0];
        response = `The ${best.brand} has the longest battery life (${best.specs.Battery}).`;
      } else if (q.includes('gaming') || q.includes('game')) {
        const best = compareProducts.find(p => p.specs.Graphics.includes('RTX')) || compareProducts[0];
        response = `For gaming, the ${best.brand} is best suited with ${best.specs.Graphics}.`;
      } else if (q.includes('light') || q.includes('portable') || q.includes('travel')) {
        const best = [...compareProducts].sort((a, b) =>
          parseFloat(a.specs.Weight.match(/[\d.]+/)?.[0] || '999') - parseFloat(b.specs.Weight.match(/[\d.]+/)?.[0] || '999')
        )[0];
        response = `The lightest option is the ${best.brand} at ${best.specs.Weight}.`;
      } else {
        response = `Comparing: ${compareProducts.map(p => `${p.brand} ($${p.price})`).join(' vs ')}`;
      }

      setAnswer(response);
      setIsAnswering(false);
    }, 600);
  };

  const toggleFilter = (id: string) => {
    setActiveFilters(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const filteredProducts = activeFilters.length > 0
    ? compareProducts.filter(p => activeFilters.every(id => filterOptions.find(f => f.id === id)?.filter(p)))
    : compareProducts;

  const shareComparison = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    alert('Comparison link copied to clipboard!');
  };

  if (compareProducts.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">No products selected</h1>
          <Link href="/"><Button className="bg-[#FFD814] hover:bg-[#F7CA00] text-black">Back to Products</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Header */}
      <header className="bg-[#131921] text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link href="/" className="text-2xl font-bold hover:opacity-80 transition">amazon</Link>
          <div className="flex-1" />

          {/* Column Width Controls */}
          <div className="flex gap-1 bg-white/10 rounded-lg p-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setColumnWidth('compact')}
              className={`h-8 px-3 ${columnWidth === 'compact' ? 'bg-white text-black' : 'text-white hover:bg-white/20'}`}
            >
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              Compact
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setColumnWidth('normal')}
              className={`h-8 px-3 ${columnWidth === 'normal' ? 'bg-white text-black' : 'text-white hover:bg-white/20'}`}
            >
              Normal
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setColumnWidth('wide')}
              className={`h-8 px-3 ${columnWidth === 'wide' ? 'bg-white text-black' : 'text-white hover:bg-white/20'}`}
            >
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              Wide
            </Button>
          </div>

          {/* Manage Products Button */}
          <Sheet open={showManageSheet} onOpenChange={setShowManageSheet}>
            <SheetTrigger asChild>
              <Button variant="outline" className="bg-transparent border-[#febd69] text-[#febd69] hover:bg-[#febd69] hover:text-black">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                Manage Products ({compareProducts.length}/{MAX_PRODUCTS})
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[500px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Manage Products</SheetTitle>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Current Products */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Currently Comparing ({compareProducts.length})
                  </h3>
                  <div className="space-y-2">
                    {compareProducts.map((product) => (
                      <Card key={product.id} className="p-3 flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm truncate">{product.brand}</h4>
                          <p className="text-xs text-gray-600">${product.price}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeProduct(product.id)}
                          disabled={compareProducts.length <= 2}
                          className="border-red-300 text-red-600 hover:bg-red-50"
                        >
                          Remove
                        </Button>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Available Products */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Available Products
                  </h3>
                  <div className="space-y-2">
                    {availableProducts.map((product) => (
                      <Card key={product.id} className="p-3 flex items-center gap-3 hover:shadow-md transition">
                        <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm truncate">{product.brand}</h4>
                          <p className="text-xs text-gray-600">${product.price}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => addProduct(product.id)}
                          disabled={compareProducts.length >= MAX_PRODUCTS}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          Add
                        </Button>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Dialog open={showShareDialog} onOpenChange={setShowShareDialog}>
            <DialogTrigger asChild>
              <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Share Comparison</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <p className="text-sm text-gray-600">Share this comparison link with others.</p>
                <Button onClick={shareComparison} className="w-full bg-blue-600 hover:bg-blue-700">
                  Copy Link
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">← Back</Button>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-light mb-2">Compare Laptops</h1>
          <p className="text-gray-600">AI-powered insights and comparison</p>
        </div>

        {/* Priority Panel */}
        <Card className="mb-6 p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <div className="flex items-start gap-3">
            <div className="bg-amber-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">⚡</div>
            <div className="flex-1">
              <h3 className="font-semibold mb-2">What matters most to you?</h3>
              <div className="flex gap-2 mb-3 flex-wrap">
                {['Video Editing', 'Portability', 'Gaming', 'Budget', 'Long Battery'].map((p) => (
                  <Button key={p} size="sm" variant="outline" onClick={() => { setUserPriority(p); handleSetPriority(); }}
                    className="border-amber-600 text-amber-700 hover:bg-amber-600 hover:text-white">
                    {p}
                  </Button>
                ))}
              </div>
              <div className="flex gap-3">
                <Input value={userPriority} onChange={(e) => setUserPriority(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSetPriority()}
                  placeholder="e.g., Video editing, Portability, Gaming..." />
                <Button onClick={handleSetPriority} disabled={!userPriority.trim()}
                  className="bg-amber-600 hover:bg-amber-700">Analyze</Button>
              </div>
              {prioritySummary && (
                <div className="mt-4 space-y-3">
                  <div className="p-4 bg-white border-2 border-amber-300 rounded-lg shadow-sm">
                    <p className="text-lg" dangerouslySetInnerHTML={{ __html: prioritySummary.replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-700">$1</strong>') }} />
                  </div>

                  {/* Detailed analysis for each product */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-700">Detailed Analysis:</h4>
                    {priorityDetails.map((item, index) => (
                      <div
                        key={item.product.id}
                        className={`p-4 rounded-lg border-2 ${
                          index === 0
                            ? 'bg-amber-50 border-amber-300'
                            : index === 1
                            ? 'bg-blue-50 border-blue-200'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-semibold text-gray-900">
                            {index === 0 && '🏆 '}
                            {index === 1 && '🥈 '}
                            {index === 2 && '🥉 '}
                            {item.product.brand} {item.product.name.split('-')[0]}
                          </h5>
                          <span className={`text-sm font-bold px-2 py-1 rounded ${
                            index === 0
                              ? 'bg-amber-600 text-white'
                              : 'bg-gray-200 text-gray-700'
                          }`}>
                            Score: {Math.round(item.score)}
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {item.reasons.map((reason, idx) => (
                            <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                              <span className={`flex-shrink-0 ${
                                reason.startsWith('✓') ? 'text-green-600' :
                                reason.startsWith('~') ? 'text-yellow-600' :
                                'text-red-600'
                              }`}>
                                {reason.substring(0, 1)}
                              </span>
                              <span>{reason.substring(2)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* AI Summary */}
        <Card className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <div className="flex gap-3">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">🤖</div>
            <div>
              <h2 className="font-semibold mb-2">AI Summary</h2>
              <p className="text-gray-700">{generateAISummary()}</p>
            </div>
          </div>
        </Card>

        {/* Q&A */}
        <Card className="mb-6 p-6 border-2">
          <h3 className="font-semibold mb-3">Ask a Question</h3>
          <div className="flex gap-3">
            <Input value={question} onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
              placeholder="e.g., Which has the best battery life?" />
            <Button onClick={handleAskQuestion} disabled={!question.trim() || isAnswering}
              className="bg-blue-600 hover:bg-blue-700">{isAnswering ? 'Thinking...' : 'Ask'}</Button>
          </div>
          {answer && (
            <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded">
              <p className="text-gray-800">{answer}</p>
            </div>
          )}
        </Card>

        {/* Filters */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Filters</h3>
          <div className="flex gap-2 flex-wrap">
            {filterOptions.map(opt => {
              const count = compareProducts.filter(opt.filter).length;
              const active = activeFilters.includes(opt.id);
              return (
                <button key={opt.id} onClick={() => toggleFilter(opt.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    active ? 'bg-gray-800 text-white' : 'bg-white border-2 border-gray-200 hover:border-gray-300'
                  }`}>
                  {opt.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="comparison">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="comparison">Detailed Comparison</TabsTrigger>
            <TabsTrigger value="reviews">Review Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="comparison">
            <TooltipProvider>
              {/* Improved horizontal scroll with sticky first column */}
              <div className="relative">
                {/* Scroll hint */}
                {filteredProducts.length > 2 && (
                  <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-blue-800">Scroll horizontally to view all products</p>
                  </div>
                )}

                <div className="overflow-x-auto pb-4 comparison-scroll">
                  <div className="min-w-max">
                    {/* Products Header - Larger cards */}
                    <div className="grid gap-4 mb-8" style={{
                      gridTemplateColumns: `${getColumnWidths(columnWidth, filteredProducts.length).label} repeat(${filteredProducts.length}, ${getColumnWidths(columnWidth, filteredProducts.length).product})`
                    }}>
                      <div className="sticky left-0 z-10 bg-gradient-to-b from-white via-gray-50 to-white" />
                      {filteredProducts.map((p, idx) => (
                        <Card key={p.id} className={`p-6 text-center hover:shadow-xl transition-all duration-300 relative ${compactView ? '' : 'transform hover:-translate-y-2'}`}>
                          {/* Remove button */}
                          <button
                            onClick={() => removeProduct(p.id)}
                            disabled={filteredProducts.length <= 2}
                            className="absolute top-3 right-3 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-red-600 transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                            title="Remove this product"
                          >
                            ×
                          </button>
                          <img
                            src={p.image}
                            alt={p.name}
                            className={`w-full ${compactView ? 'h-32' : 'h-48'} object-cover rounded-lg mb-4 shadow-sm`}
                          />
                          <h3 className={`font-bold ${compactView ? 'text-base' : 'text-lg'} mb-2`}>{p.brand}</h3>
                          <p className={`text-xs text-gray-600 mb-3 ${compactView ? 'line-clamp-1' : 'line-clamp-2'}`}>
                            {p.name.split('-')[0]}
                          </p>
                          <div className={`${compactView ? 'text-xl' : 'text-2xl'} font-bold text-green-700 mb-2`}>
                            ${p.price.toFixed(2)}
                          </div>
                          {p.originalPrice && (
                            <div className="text-sm text-gray-500 line-through mb-3">
                              ${p.originalPrice.toFixed(2)}
                            </div>
                          )}
                          <div className="flex justify-center items-center gap-1 mb-4">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className={`w-4 h-4 ${i < Math.floor(p.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                            <span className="text-sm ml-1 font-medium">{p.rating}</span>
                          </div>
                          <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-semibold shadow-md hover:shadow-lg transition-all">
                            Add to Cart
                          </Button>
                        </Card>
                      ))}
                    </div>

                    {/* Categorized Specs with sticky first column */}
                    {Object.entries(specCategories).map(([key, cat]) => (
                      <div key={key} className="mb-8">
                        <div className="bg-gradient-to-r from-gray-100 to-gray-50 p-4 rounded-lg mb-3 shadow-sm">
                          <h3 className="font-bold text-lg flex items-center gap-2">
                            <span className="text-2xl">{cat.icon}</span>
                            {cat.label}
                          </h3>
                        </div>

                        {cat.specs.map(spec => {
                          if (!filteredProducts.some(p => p.specs[spec])) return null;

                          return (
                            <div key={spec} className="grid gap-6 mb-2 hover:bg-gray-50/80 transition-colors rounded-lg p-3"
                              style={{ gridTemplateColumns: `${getColumnWidths(columnWidth, filteredProducts.length).label} repeat(${filteredProducts.length}, ${getColumnWidths(columnWidth, filteredProducts.length).product})` }}>
                              <div className="sticky left-0 z-10 bg-white font-semibold text-sm flex items-center gap-2 p-4 rounded-lg border-2 border-gray-200 shadow-sm">
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <button className="text-blue-600 hover:text-blue-800 transition-colors">
                                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                      </svg>
                                    </button>
                                  </TooltipTrigger>
                                  <TooltipContent className="max-w-xs p-4 bg-gray-900 text-white shadow-xl">
                                    <p className="text-sm leading-relaxed">{specExplanations[spec]}</p>
                                  </TooltipContent>
                                </Tooltip>
                                <span className={compactView ? 'text-xs' : 'text-sm'}>{spec}</span>
                              </div>
                              {filteredProducts.map(p => (
                                <div key={p.id} className={`bg-white border-2 border-gray-200 ${compactView ? 'p-3' : 'p-4'} ${compactView ? 'text-xs' : 'text-sm'} rounded-lg hover:border-blue-300 hover:shadow-md transition-all`}>
                                  {p.specs[spec] || 'N/A'}
                                </div>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    ))}

                    {/* Quality Indicators */}
                    <div className="mb-8">
                      <div className="bg-gradient-to-r from-green-100 to-emerald-50 p-4 rounded-lg mb-3 shadow-sm">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                          <span className="text-2xl">✓</span>
                          Quality & Reliability
                        </h3>
                      </div>

                      {/* Durability */}
                      <div className="grid gap-6 mb-2 p-3" style={{ gridTemplateColumns: `${getColumnWidths(columnWidth, filteredProducts.length).label} repeat(${filteredProducts.length}, ${getColumnWidths(columnWidth, filteredProducts.length).product})` }}>
                        <div className="sticky left-0 z-10 bg-white font-semibold text-sm flex items-center p-4 rounded-lg border-2 border-gray-200 shadow-sm">
                          Durability Score
                        </div>
                        {filteredProducts.map(p => (
                          <div key={p.id} className="bg-white border-2 border-gray-200 p-4 rounded-lg hover:shadow-md transition-all">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-1000 ${
                                    p.durabilityScore >= 9 ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
                                    p.durabilityScore >= 8 ? 'bg-gradient-to-r from-green-400 to-green-500' :
                                    'bg-gradient-to-r from-yellow-400 to-yellow-500'
                                  }`}
                                  style={{ width: `${p.durabilityScore * 10}%` }}
                                />
                              </div>
                              <span className="text-sm font-bold whitespace-nowrap">{p.durabilityScore}/10</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Return Rate */}
                      <div className="grid gap-6 p-3" style={{ gridTemplateColumns: `${getColumnWidths(columnWidth, filteredProducts.length).label} repeat(${filteredProducts.length}, ${getColumnWidths(columnWidth, filteredProducts.length).product})` }}>
                        <div className="sticky left-0 z-10 bg-white font-semibold text-sm flex items-center p-4 rounded-lg border-2 border-gray-200 shadow-sm">
                          Return Rate
                        </div>
                        {filteredProducts.map(p => (
                          <div key={p.id} className="bg-white border-2 border-gray-200 p-4 rounded-lg hover:shadow-md transition-all">
                            <div className="flex items-center gap-3">
                              <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-1000 ${
                                    p.returnRate < 3 ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
                                    p.returnRate < 5 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                                    'bg-gradient-to-r from-red-400 to-red-500'
                                  }`}
                                  style={{ width: `${Math.min(p.returnRate * 10, 100)}%` }}
                                />
                              </div>
                              <span className="text-sm font-bold whitespace-nowrap">{p.returnRate}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TooltipProvider>
          </TabsContent>

          <TabsContent value="reviews">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map(p => (
                <Card key={p.id} className="p-6">
                  <div className="flex gap-3 mb-4">
                    <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded" />
                    <div>
                      <h3 className="font-semibold text-sm">{p.brand}</h3>
                      <div className="flex mt-1">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-3 h-3 ${i < Math.floor(p.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <h4 className="font-semibold text-sm text-green-700 mb-2">✓ Pros</h4>
                    <ul className="space-y-1">
                      {p.reviewInsights?.pros.map((pro, i) => (
                        <li key={i} className="text-xs text-gray-700 flex gap-2">
                          <span className="text-green-600">✓</span>{pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-3">
                    <h4 className="font-semibold text-sm text-orange-700 mb-2">! Cons</h4>
                    <ul className="space-y-1">
                      {p.reviewInsights?.cons.map((con, i) => (
                        <li key={i} className="text-xs text-gray-700 flex gap-2">
                          <span className="text-orange-600">!</span>{con}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {p.reviewInsights?.commonReturnReasons && p.reviewInsights.commonReturnReasons.length > 0 && (
                    <div className="border-t pt-3">
                      <h4 className="font-semibold text-sm text-red-700 mb-2">→ Return Reasons ({p.returnRate}%)</h4>
                      <ul className="space-y-1">
                        {p.reviewInsights.commonReturnReasons.map((r, i) => (
                          <li key={i} className="text-xs text-gray-700 flex gap-2">
                            <span className="text-red-600">→</span>{r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* "People like you" Section */}
        <Card className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Recommended for You
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {availableProducts.slice(0, 3).map(p => (
              <div key={p.id} className="group">
                <Card className="p-3 hover:shadow-lg transition cursor-pointer">
                  <img src={p.image} alt={p.name} className="w-full h-24 object-cover rounded mb-2" />
                  <h4 className="text-xs font-semibold mb-1">{p.brand}</h4>
                  <div className="text-sm font-bold mb-2">${p.price}</div>
                  <Button
                    size="sm"
                    onClick={() => addProduct(p.id)}
                    disabled={compareProducts.length >= MAX_PRODUCTS}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs"
                  >
                    Add to Comparison
                  </Button>
                </Card>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Custom scrollbar styles */}
      <style jsx global>{`
        .comparison-scroll::-webkit-scrollbar {
          height: 12px;
        }
        .comparison-scroll::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .comparison-scroll::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 10px;
        }
        .comparison-scroll::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
}
