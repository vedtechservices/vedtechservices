'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2, Code, Award, TrendingUp, Quote, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import PageMeta from '@/components/common/PageMeta';
import portfolioProjects  from '@/data/portfolio';

export default function PortfolioProject() {
  const pathname = usePathname() || '';
  const slug = pathname.split('/').filter(Boolean).at(-1) || '';
  const project = portfolioProjects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="container py-24 text-center">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="text-muted-foreground mb-8">We couldn't find the portfolio project you're looking for.</p>
        <Button asChild><a href="/portfolio"><ArrowLeft className="mr-2 h-4 w-4" />Back to Portfolio</a></Button>
      </section>
    );
  }

  const Icon = project.icon;

  return (
    <>
      <PageMeta title={`${project.name} | VedTech Services Portfolio`} description={project.description} />
      <main className="w-full">
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
          <div className="absolute inset-0 bg-grid-white/[0.04] bg-[size:50px_50px]" />
          <div className="container relative z-10 py-12 md:py-20">
            <a href="/portfolio" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white mb-8 transition-colors"><ArrowLeft className="h-4 w-4" /> All Projects</a>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <Badge className={`bg-gradient-to-r ${project.color} text-white border-0`}><Icon className="h-3.5 w-3.5 mr-1.5" />{project.category}</Badge>
                <h1 className="text-3xl md:text-5xl font-bold text-balance">{project.name}</h1>
                <p className="text-slate-300 text-lg leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild size="lg"><a href={project.link} target="_blank" rel="noopener noreferrer">Live Demo <ExternalLink className="ml-2 h-4 w-4" /></a></Button>
                  <Button asChild variant="outline" size="lg" className="border-white/30 bg-white/5 text-white hover:bg-white/10"><a href="/contact">Start a Project <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
                </div>
              </div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={project.image} alt={`${project.name} project preview`} className="w-full aspect-video object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-background">
          <div className="container grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-10">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold">Project Overview</h2>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
              </div>
              <div className="space-y-5">
                <h2 className="text-2xl font-bold flex items-center gap-2"><Award className="h-5 w-5 text-primary" />Key Features</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feature, index) => <div key={index} className="flex items-start gap-3 rounded-xl border p-4"><CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" /><span className="text-sm font-medium">{feature}</span></div>)}
                </div>
              </div>
              <div className="space-y-5">
                <h2 className="text-2xl font-bold flex items-center gap-2"><Layers className="h-5 w-5 text-primary" />Technology Stack</h2>
                <div className="flex flex-wrap gap-2">{project.tech.map((tech, index) => <Badge key={index} variant="outline" className="px-3 py-1.5 text-sm">{tech}</Badge>)}</div>
              </div>
              <div className="space-y-5">
                <h2 className="text-2xl md:text-3xl font-bold">Project Case Study</h2>
                <div className="grid gap-4">
                  {[{title:'The Challenge',text:project.caseStudy.challenge,icon:TrendingUp,style:'border-red-200 dark:border-red-900'},{title:'Our Solution',text:project.caseStudy.solution,icon:Code,style:'border-blue-200 dark:border-blue-900'},{title:'The Result',text:project.caseStudy.result,icon:Award,style:'border-green-200 dark:border-green-900'}].map((item) => { const ItemIcon=item.icon; return <Card key={item.title} className={item.style}><CardContent className="p-5"><h3 className="font-semibold flex items-center gap-2 mb-2"><ItemIcon className="h-4 w-4 text-primary" />{item.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p></CardContent></Card>; })}
                </div>
              </div>
              <div className="rounded-2xl border bg-muted/30 p-6 md:p-8">
                <Quote className="h-8 w-8 text-primary/50 mb-4" />
                <p className="text-lg italic leading-relaxed">“{project.testimonial.text}”</p>
                <div className="mt-5"><p className="font-semibold">{project.testimonial.author}</p><p className="text-sm text-muted-foreground">{project.testimonial.role}</p></div>
              </div>
            </div>
            <aside className="space-y-5">
              <Card className="lg:sticky lg:top-24"><CardContent className="p-6 space-y-5">
                <h3 className="text-xl font-bold">Explore This Project</h3>
                <p className="text-sm text-muted-foreground">Experience the project live or contact VedTech Services to build a solution for your business.</p>
                <Button asChild className="w-full"><a href={project.link} target="_blank" rel="noopener noreferrer">Visit Live Demo <ExternalLink className="ml-2 h-4 w-4" /></a></Button>
                <Button asChild variant="outline" className="w-full"><a href="/contact">Discuss Your Project</a></Button>
                <div className="border-t pt-4"><p className="text-sm font-medium mb-2">Project Category</p><Badge variant="secondary">{project.category}</Badge></div>
              </CardContent></Card>
            </aside>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-gradient-to-br from-primary via-blue-600 to-primary text-white">
          <div className="container text-center max-w-3xl space-y-5"><h2 className="text-3xl md:text-4xl font-bold">Have a Similar Project in Mind?</h2><p className="text-blue-100 text-lg">Let's build a digital solution tailored to your business needs.</p><div className="flex flex-col sm:flex-row justify-center gap-4"><Button asChild size="lg" variant="secondary"><a href="/contact">Get Free Consultation</a></Button><Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white"><a href="https://wa.me/917858971869?text=Hi%2C%20I%20want%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></Button></div></div>
        </section>
      </main>
    </>
  );
}
