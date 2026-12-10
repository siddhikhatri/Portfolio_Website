// Edit this file to update the portfolio. Add PDFs and local video files to public/.
// Use paths such as "siddhi-khatri-resume.pdf" or full https:// links.

import Hanumanji_Reel from './videos/Hanumanji_Reel.mp4';
import Gratitude from './videos/Gratitude.mp4';
import Shoot_Edit from './videos/Shoot_Edit.mp4';
import Mine from './videos/Mine.mp4';


type Project = { title: string; description: string; context?: string; tools?: string[]; url?: string }
type Video = { title: string;  source?: { kind: 'file' | 'youtube' | 'drive' | 'instagram'; url: string }; captions?: string }
type Entry = { title: string; organization?: string; dates?: string; details?: string; highlights?: string[] }
type Skill = { title: string; icon: string; items: string[]; note?: string }

export const portfolio = {
  name: 'Siddhi Khatri',
  initials: 'SK',
  degree: 'MCA graduate',
  headline: 'Digital marketing',
  location: 'Ahmedabad, Gujarat',
  intro: 'I’m an MCA graduate seeking a digital marketing role. I’ve built full-stack MERN apps and have an interest in video editing.',
  about: 'I built a travel booking platform during a four-month MERN internship in my final MCA semester. My work covered responsive interfaces, REST APIs, and authentication. I’m now looking to grow in digital marketing and have completed the Meta Ads Zero To One certificate.',
  skills: [
    { title: 'Marketing', icon: 'spark', items: ['Digital marketing', 'Meta Ads Zero To One certificate'] },
    { title: 'Video', icon: 'video', items: ['Video shooting', 'Video editing'] },
    { title: 'Development', icon: 'code', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'PHP', 'Node.js', 'Express.js', 'REST APIs', 'JWT authentication', 'MongoDB', 'Mongoose', 'MySQL', 'VS Code', 'GitHub', 'Postman'] },
  ] as Skill[],
  projects: [
    {
      title: 'Tours Finder & Booking Platform',
      context: 'MCA final-year project',
      description: 'Built a travel platform for destinations across India. Users can search and sort trips, send enquiries, book online, download invoices, and submit or read reviews. REST APIs use JWT authentication for user access.',
      tools: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    },
    {
      title: 'Salon Appointment & E-commerce System',
      context: 'BCA final-year project',
      description: 'Built a platform for booking salon appointments and buying beauty products. Designed the MySQL schema and wrote the PHP backend for appointments, products, and orders.',
      tools: ['PHP', 'MySQL'],
    },
  ] as Project[],
  // videos: ['https://www.instagram.com/share/BAaJS49BRj',] as Video[],

  videos: [
    {
      title: 'Instagram Reel',
      // role: 'Video Editor', // optional
      // tools: ['CapCut', 'Canva'], // optional — edit to match what you used
      source: {
        kind: 'file',
        url: Mine,
      },
    },
    {
      title: 'Instagram Reel',
      // role: 'Video Editor', // optional
      // tools: ['CapCut', 'Canva'], // optional — edit to match what you used
      source: {
        kind: 'file',
        url: Hanumanji_Reel,
      },
    },

    {
      title: 'Instagram Reel',
      // role: 'Video Editor', // optional
      // tools: ['CapCut', 'Canva'], // optional — edit to match what you used
      source: {
        kind: 'file',
        url: Shoot_Edit,
      },
    },

    {
      title: 'Instagram Reel',
      // role: 'Video Editor', // optional
      // tools: ['CapCut', 'Canva'], // optional — edit to match what you used
      source: {
        kind: 'file',
        url: Gratitude,
      },
    },


  ] as Video[],

  internship: [{
    title: 'MERN Stack Developer Intern',
    dates: '4 months · MCA final semester',
    details: 'Training & Internship Program',
    highlights: [
      'Built responsive React components for browsing and booking trips.',
      'Integrated Node.js and Express.js APIs with MongoDB and Mongoose for tour listings, bookings, and user management.',
      'Built an admin panel for tour packages, bookings, and enquiries, and implemented JWT authentication for users and admins.',
    ],
  }] as Entry[],
  education: [
    { title: 'Master of Computer Applications (MCA)', organization: 'R.B. Institute of Management'},
    //  dates: 'Aug 2024 – Apr 2026', details: 'CGPA: 8.46' },
    { title: 'Bachelor of Computer Applications (BCA)', organization: 'Som Lalit Institute of Computer Application',},
      //  dates: 'Aug 2021 – May 2024', details: 'CGPA: 7.50' },
  ] as Entry[],
  certifications: [
    { title: 'Meta Ads Zero To One Certificate' },
    { title: 'MERN Stack Training & Internship Certificate' },
    { title: 'Data Analytics Job Simulation', organization: 'Deloitte', details: 'Virtual internship' },
    { title: 'Data Analytics Internship', organization: 'CodeAlpha', details: '1 month' },
  ] as Entry[],
  contact: {
    email: 'siddhikhatri04@gmail.com',
    // phone: '+917861999087',
    github: 'https://github.com/siddhikhatri',
    resume: 'Siddhi_Khatri_Digital_Marketing_CV.pdf',
  },
}
