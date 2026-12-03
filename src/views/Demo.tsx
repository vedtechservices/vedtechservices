'use client';

import React, { useState, useMemo } from 'react';
import { Code, Search, Filter, X, Star, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PageMeta from '@/components/common/PageMeta';
import portfolioProjects, { portfolioCategories } from '@/data/portfolio';

const Demo: React.FC = () => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    return portfolioProjects.filter(demo => {
      const matchCat = selectedCategory === 'All' || demo.category === selectedCategory;
      const query = search.toLowerCase().trim();
      const matchSearch = query === '' ||
        demo.name.toLowerCase().includes(query) ||
        demo.category.toLowerCase().includes(query) ||
        demo.description.toLowerCase().includes(query) ||
        demo.tech.some(t => t.toLowerCase().includes(query));
      return matchCat && matchSearch;
    });
  }, [search, selectedCategory]);

  const clearFilters = () => { setSearch(''); setSelectedCategory('All'); };

  return (
    <>
      <PageMeta
        title="Live Project Portfolio — VedTech Services | 17 Projects"
        description="Explore live projects built by VedTech Services — from e-commerce platforms and school management systems to hospital software and food delivery apps."
      />
      <div className="flex flex-col w-full">
        {/* Hero */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:60px_60px]" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <Badge className="bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 border-blue-400/30">
                <Code className="h-3 w-3 mr-1" /> Live Portfolio
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">Our Project Portfolio</h1>
              <p className="text-slate-300 text-lg">{portfolioProjects.length} projects across industries — explore project details, features, case studies and live demos.</p>
              <div className="flex items-center justify-center gap-8 pt-4">
                {[{ val: `${portfolioProjects.length}+`, label: 'Projects' }, { val: '50+', label: 'Happy Clients' }, { val: '98%', label: 'Satisfaction' }].map((s, i) => (
                  <React.Fragment key={s.label}>
                    {i > 0 && <div className="h-12 w-px bg-slate-700" />}
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-400">{s.val}</div>
                      <div className="text-sm text-slate-400">{s.label}</div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Search and filters */}
        <section className="py-8 bg-white border-b sticky top-0 z-40 shadow-sm">
          <div className="container">
            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by project name, category, or technology..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-10 h-10"
                />
                {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Filter className="h-4 w-4 text-muted-foreground hidden md:block" />
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[220px] h-10"><SelectValue placeholder="Filter by category" /></SelectTrigger>
                  <SelectContent>
                    {portfolioCategories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
                {(search || selectedCategory !== 'All') && <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground gap-1"><X className="h-3.5 w-3.5" /> Clear</Button>}
              </div>
              <div className="text-sm text-muted-foreground shrink-0 flex items-center"><span className="font-semibold text-foreground">{filtered.length}</span>&nbsp;project{filtered.length !== 1 ? 's' : ''} found</div>
            </div>
            {(search || selectedCategory !== 'All') && (
              <div className="flex flex-wrap gap-2 mt-3">
                {selectedCategory !== 'All' && <Badge variant="secondary" className="gap-1 cursor-pointer" onClick={() => setSelectedCategory('All')}>{selectedCategory} <X className="h-3 w-3" /></Badge>}
                {search && <Badge variant="secondary" className="gap-1 cursor-pointer" onClick={() => setSearch('')}>"{search}" <X className="h-3 w-3" /></Badge>}
              </div>
            )}
          </div>
        </section>

        {/* Project cards */}
        <section className="py-16 bg-slate-50 min-h-[400px]">
          <div className="container">
            {filtered.length === 0 ? (
              <div className="text-center py-24 space-y-4">
                <Search className="h-12 w-12 text-muted-foreground mx-auto" />
                <h3 className="text-xl font-semibold">No projects match your search</h3>
                <p className="text-muted-foreground">Try different keywords or clear the filters.</p>
                <Button variant="outline" onClick={clearFilters}>Clear Filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map(demo => (
                  <Card
                    key={demo.slug}
                    className="group hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-primary/30 cursor-pointer h-full flex flex-col"
                    onClick={() => router.push(`/portfolio/${demo.slug}`)}
                  >
                    <div className="relative aspect-video overflow-hidden bg-slate-200">
                      <img src={demo.image} alt={demo.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute top-3 left-3">
                        <Badge className={`bg-gradient-to-r ${demo.color} text-white border-0 text-xs`}>
                          <demo.icon className="h-3 w-3 mr-1" />{demo.category}
                        </Badge>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <Button size="sm" variant="secondary" className="gap-2 shadow-xl" tabIndex={-1}>View Details <ArrowRight className="h-4 w-4" /></Button>
                      </div>
                    </div>
                    <CardContent className="p-5 space-y-3 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-balance leading-tight">{demo.name}</h3>
                        <div className="flex shrink-0">{[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}</div>
                      </div>
                      <p className="text-slate-500 text-sm line-clamp-2 text-pretty flex-1">{demo.description}</p>
                      <div className="bg-slate-50 rounded-lg p-3 border-l-2 border-primary/40">
                        <p className="text-xs text-slate-600 italic line-clamp-2">"{demo.testimonial.text}"</p>
                        <p className="text-xs font-semibold text-slate-700 mt-1">— {demo.testimonial.author}</p>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {demo.tech.slice(0, 3).map((t, i) => <Badge key={i} variant="outline" className="text-xs bg-white">{t}</Badge>)}
                        {demo.tech.length > 3 && <Badge variant="outline" className="text-xs bg-white">+{demo.tech.length - 3}</Badge>}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-primary via-blue-600 to-primary text-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Start Your Project?</h2>
              <p className="text-blue-100 text-lg">Let's build something amazing together. Get a free consultation and see how we can help transform your business.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6"><a href="/contact">Get Free Consultation</a></Button>
                <Button asChild size="lg" className="text-lg px-8 py-6 bg-green-600 hover:bg-green-700 text-white"><a href="https://wa.me/917858971869?text=Hi%2C%20I%20want%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Demo;
