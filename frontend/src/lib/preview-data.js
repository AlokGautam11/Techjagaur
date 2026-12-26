export const site = {
  name: 'TechJaguar Academy',
  phone: '+91 96308 57026',
  phoneLink: '+919630857026',
  email: 'admin@techjagaur.in',
  address: 'Azad Nagar, opposite Bajrang Nagar Gate',
  city: 'Rewa, Madhya Pradesh 486001',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.techjaguar.in',
  maps: 'https://www.google.com/maps/search/?api=1&query=Techjaguar+Academy+Azad+Nagar+Rewa+486001'
};
export const courses = [{
  id: 'full-stack',
  title: 'Full Stack Web Development',
  category: 'Development',
  duration: '6 months',
  level: 'Beginner friendly',
  description: 'Turn your ideas into websites and applications. Build for the web, from your first line of HTML to a complete full stack app.',
  tags: ['React', 'Node.js', 'MongoDB'],
  icon: 'code',
  color: 'purple',
  project: 'Build & deploy a full stack application',
  syllabus: ['HTML, CSS & responsive design', 'Modern JavaScript', 'React components, state & routing', 'Node.js, APIs & MongoDB', 'Deployment & portfolio project']
}, {
  id: 'ai-data',
  title: 'AI & Data Science',
  category: 'AI & Data',
  duration: '6 months',
  level: 'Foundations to applied AI',
  description: 'Make sense of data and build intelligent experiences. Explore Python, machine learning, and the tools shaping tomorrow.',
  tags: ['Python', 'Machine learning', 'Generative AI'],
  icon: 'spark',
  color: 'blue',
  project: 'Create an intelligent data application',
  syllabus: ['Python programming foundations', 'Pandas, NumPy & data exploration', 'Visualisation & statistics', 'Machine learning fundamentals', 'Responsible AI & applied project']
}, {
  id: 'cybersecurity',
  title: 'Cybersecurity & Ethical Hacking',
  category: 'Cybersecurity',
  duration: '4 months',
  level: 'Beginner friendly',
  description: 'Learn to protect systems, understand security risks, and practise defensive skills in a guided, authorised lab environment.',
  tags: ['Networking', 'Linux', 'Security labs'],
  icon: 'shield',
  color: 'mint',
  project: 'Design a secure network & response plan',
  syllabus: ['Networking fundamentals', 'Linux & access controls', 'Web security principles', 'Defensive monitoring & incident response', 'Security reporting & lab project']
}, {
  id: 'python',
  title: 'Python Programming',
  category: 'Programming',
  duration: '3 months',
  level: 'No experience needed',
  description: 'Start simple, think logically, and solve real problems with one of the most versatile programming languages.',
  tags: ['Python', 'Problem solving', 'Automation'],
  icon: 'terminal',
  color: 'amber',
  project: 'Build an everyday automation tool',
  syllabus: ['Variables, types & control flow', 'Functions & modules', 'Files & data structures', 'Object-oriented programming', 'Automation project']
}, {
  id: 'java',
  title: 'Java & Data Structures',
  category: 'Programming',
  duration: '4 months',
  level: 'Beginner to intermediate',
  description: 'Build a strong foundation with Java, data structures, and a practical approach to problem solving.',
  tags: ['Java', 'DSA', 'OOP'],
  icon: 'code',
  color: 'rose',
  project: 'Create a Java application',
  syllabus: ['Java syntax & programming logic', 'Object-oriented design', 'Collections & data structures', 'Algorithms & complexity basics', 'Java application project']
}, {
  id: 'frontend',
  title: 'Frontend Development',
  category: 'Development',
  duration: '3 months',
  level: 'Beginner friendly',
  description: 'Bring interfaces to life. Craft accessible, responsive websites that look great on every screen.',
  tags: ['HTML & CSS', 'JavaScript', 'React'],
  icon: 'layers',
  color: 'blue',
  project: 'Publish your personal portfolio website',
  syllabus: ['Semantic HTML & accessibility', 'CSS & responsive design', 'JavaScript & the DOM', 'Introduction to React', 'Portfolio & deployment']
}];
export const initialOffer = {
  title: 'Your next chapter starts with a skill.',
  text: 'Hands-on tech programs in Rewa.',
  cta: 'Explore programs',
  active: true
};
export const faqs = [['Can I join without any coding experience?', 'Yes. Our beginner pathways start with the fundamentals. Talk to our team about your background and we will help you choose a suitable starting point.'], ['Where is TechJaguar Academy located in Rewa?', 'Find us in Azad Nagar, opposite Bajrang Nagar Gate, Rewa, Madhya Pradesh 486001. Visit the campus to meet our team and discuss your learning goals.'], ['What are the course fees and batch timings?', 'Fees and schedules depend on the program and upcoming batch. Call +91 96308 57026 or send an enquiry for current details. Ask our team about the duration and schedule for your selected course.'], ['Will I work on practical projects?', 'Our pathways combine guided practice with a portfolio project. Ask the admissions team about the project scope and syllabus for your chosen course.'], ['Do you guarantee a job after the course?', 'No job or salary outcome is guaranteed. Our focus is practical learning, portfolio development, and preparation for your next step. Ask the team about the career support available for your program.']];
