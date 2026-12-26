// Biography, recognition and certification details supplied by the academy owner.
export const directorProfile = {
  name: 'Er. Prateek Gautam',
  role: 'Director & Trainer',
  affiliation: 'Founder, TechJaguar Academy',
  designation: 'Red Hat Certified Engineer & Corporate Trainer',
  initials: 'PG',
  portraitUrl: '', // Admin → Director photo stores the live portrait in MongoDB/Cloudinary.
  biography: [
    'Er. Prateek Gautam is a software engineer, corporate trainer, and founder of TechJaguar Academy in Rewa. He helps students and aspiring professionals connect academic knowledge with the practical skills used in technology workplaces.',
    'His expertise spans Python, artificial intelligence, machine learning, data science, cybersecurity, cloud computing, and web development. Through hands-on workshops, coding bootcamps, mentorship, and cyber-awareness sessions, he helps learners build, practise, and apply what they learn.',
  ],
  facts: [
    { icon: 'shield', label: 'Red Hat certifications', value: 'RHCSA · RHCE' },
    { icon: 'terminal', label: 'Specialised certifications', value: 'Ansible Automation · OpenShift' },
    { icon: 'spark', label: 'Recognition', value: 'Red Hat Rising Star' },
    { icon: 'people', label: 'Training approach', value: 'Workshops, bootcamps & mentorship' },
  ],
  expertise: ['Python', 'Artificial intelligence', 'Machine learning', 'Data science', 'Cybersecurity', 'Cloud computing', 'Web development'],
  studentExpectations: [
    { icon: 'code', title: 'Learn by building', text: 'Put concepts to work through guided coding exercises, practical labs, and projects.' },
    { icon: 'terminal', title: 'Connect with workplace tools', text: 'Explore tools and workflows relevant to your program, from Linux and automation to modern development practices.' },
    { icon: 'people', title: 'Grow with guidance', text: 'Ask questions, improve your approach with feedback, and build work you can demonstrate and explain.' },
  ],
};
