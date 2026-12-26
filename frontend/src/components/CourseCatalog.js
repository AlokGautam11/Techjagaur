'use client';

import { useState } from 'react';
import { coursePath } from '@/lib/course-links';
import Link from 'next/link';
import { useAcademy } from './AcademyProvider';
import Icon from './Icon';
import CourseImage from './CourseImage';
import { categories as courseCategories } from '@/lib/course-data';
export default function CourseCatalog({
  compact = false,
  initialCategory = 'All programs'
}) {
  const {
    data,
    refresh
  } = useAcademy();
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');
  const categories = ['All programs', ...courseCategories.filter(name => data.courses.some(c => c.category === name))];
  const filtered = data.courses.filter(c => (category === 'All programs' || c.category === category) && [c.title, c.description, ...c.tags].join(' ').toLowerCase().includes(search.toLowerCase()));
  const sorted = compact ? [...filtered].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured)) : filtered;
  const visible = compact ? sorted.slice(0, 3) : sorted;
  return <><div className="catalog-toolbar"><div className="category-tabs" aria-label="Filter programs">{categories.map(c => <button key={c} aria-pressed={category === c} className={category === c ? 'selected' : ''} onClick={() => setCategory(c)}>{c}</button>)}</div>{!compact && <label className="search-field"><Icon name="search" size={18} /><input aria-label="Search programs" placeholder="Find your next skill…" value={search} onChange={e => setSearch(e.target.value)} /></label>}</div>
 {data.error ? <div className="empty-state" role="status"><h3>Programs are temporarily unavailable.</h3><p>Please try again or contact our team for current course details.</p><button className="btn btn-secondary" onClick={() => void refresh()}>Try again</button></div> : <><div className="program-grid">{visible.map(c => <article className="program-card" key={c.id}><div className="program-photo"><CourseImage key={c.thumbnail} src={c.thumbnail} alt={c.title + ' course at TechJaguar Academy Rewa'} /><span className="program-photo-category">{c.category}</span>{c.isFeatured && <span className="program-photo-featured">Featured program</span>}</div><div className="program-body"><div className="program-meta"><span><Icon name="clock" size={15} />{c.duration}</span><span>In-person · Rewa</span></div><h3><Link href={coursePath(c)}>{c.title}</Link></h3><p>{c.description}</p>{c.tags.length > 0 && <div className="skill-tags">{c.tags.map(t => <span key={t}>{t}</span>)}</div>}<div className="program-bottom"><span>{c.level}</span><Link href={coursePath(c)} aria-label={'Explore ' + c.title}>Explore program <Icon size={16} /></Link></div></div></article>)}</div>{!filtered.length && <div className="empty-state"><Icon name="search" size={32} /><h3>{data.courses.length ? 'No matching programs' : 'New programs are coming soon.'}</h3><p>{data.courses.length ? 'Try another skill or view all programs.' : 'Contact the academy to discuss your learning goals.'}</p>{data.courses.length ? <button className="btn btn-secondary" onClick={() => {
          setSearch('');
          setCategory('All programs');
        }}>Clear filters</button> : <Link href="/contact" className="btn btn-primary">Talk to our team</Link>}</div>}</>}
</>;
}
