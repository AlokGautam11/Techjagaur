'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function GalleryGrid({ items, filterable = false }) {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const categories = ['All', ...new Set(items.map(item => item.category).filter(Boolean))];
  const visible = category === 'All' ? items : items.filter(item => item.category === category);
  const selectedIndex = visible.findIndex(item => item.id === selected);
  const active = visible[selectedIndex];
  const isOpen = Boolean(active);

  useEffect(() => {
    if (!isOpen) return;
    const element = dialog.current;
    element.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { element.close(); document.body.style.overflow = overflow; };
  }, [isOpen]);

  function move(step) {
    setSelected(visible[(selectedIndex + step + visible.length) % visible.length].id);
  }

  return <>
    {filterable && categories.length > 2 && <div className="gallery-filters" aria-label="Filter photos by activity">{categories.map(value => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{value}</button>)}</div>}
    <div className="gallery-grid">{visible.map((item, index) => <figure key={item.id} className={index === 0 ? 'gallery-feature' : ''}><button type="button" className="gallery-photo" onClick={() => setSelected(item.id)} aria-label={`Enlarge photo: ${item.title}`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 600px) 50vw, (max-width: 1000px) 50vw, 33vw" /><span className="gallery-enlarge" aria-hidden="true">↗</span></button><figcaption>{item.category && <span>{item.category}</span>}<h3>{item.title}</h3><p>{item.description}</p></figcaption></figure>)}</div>
    <dialog className="gallery-dialog" ref={dialog} aria-label="Photo viewer" aria-describedby={active ? 'gallery-photo-caption' : undefined} onCancel={event => { event.preventDefault(); setSelected(null); }} onClick={event => { if (event.target === event.currentTarget) setSelected(null); }} onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); move(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); } }}>
      {active && <div className="gallery-viewer"><div className="gallery-viewer-toolbar"><span>Photo {selectedIndex + 1} of {visible.length}</span><button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close photo viewer">Close <span aria-hidden="true">×</span></button></div><div className="gallery-full-image"><Image src={active.image} alt={active.alt} fill sizes="95vw" /></div><div className="gallery-viewer-bottom"><div id="gallery-photo-caption"><h2>{active.title}</h2><p>{active.description}</p></div>{visible.length > 1 && <div className="gallery-viewer-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous photo">←</button><button type="button" onClick={() => move(1)} aria-label="Next photo">→</button></div>}</div></div>}
    </dialog>
  </>;
}
