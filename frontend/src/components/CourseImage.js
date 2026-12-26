'use client';

import { useState } from 'react';
import Image from 'next/image';
export default function CourseImage({
  src,
  alt,
  className = ''
}) {
  const [failedSource, setFailedSource] = useState('');
  const safeSource = src && src !== failedSource ? src : '/images/course-thumbnail.jpg';
  return <Image src={safeSource} alt={alt} fill sizes="(max-width:600px) 100vw, (max-width:1000px) 50vw, 420px" className={className} onError={() => setFailedSource(safeSource)} />;
}
