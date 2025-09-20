import { Mentor, Course, Question } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const getImage = (id: string) => {
  return (
    PlaceHolderImages.find((img) => img.id === id) || {
      imageUrl: '',
      imageHint: '',
    }
  );
};

export const mentors: Mentor[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    title: 'Principal AI Scientist @ Innovate Inc.',
    specialties: ['AI/ML', 'Data Science', 'Career Growth'],
    bio: 'With over 15 years in the field, Evelyn is passionate about mentoring the next generation of AI leaders and helping them navigate the complexities of a tech career.',
    avatarUrl: getImage('mentor1').imageUrl,
    imageHint: getImage('mentor1').imageHint,
  },
  {
    id: '2',
    name: 'Johnathan Chen',
    title: 'Senior Cloud Architect @ SkyHigh Solutions',
    specialties: ['Cloud Computing', 'AWS', 'System Design'],
    bio: 'Johnathan has designed and deployed large-scale cloud infrastructures for Fortune 500 companies. He loves talking about serverless tech and DevOps culture.',
    avatarUrl: getImage('mentor2').imageUrl,
    imageHint: getImage('mentor2').imageHint,
  },
  {
    id: '3',
    name: 'Aisha Keita',
    title: 'Cybersecurity Analyst @ SecureNet',
    specialties: ['Cybersecurity', 'Ethical Hacking', 'Digital Forensics'],
    bio: 'Aisha is a certified ethical hacker dedicated to making the digital world a safer place. She enjoys guiding students into the exciting world of cybersecurity.',
    avatarUrl: getImage('mentor3').imageUrl,
    imageHint: getImage('mentor3').imageHint,
  },
  {
    id: '4',
    name: 'Marcus Bell',
    title: 'UX Design Lead @ CreativeMinds',
    specialties: ['UX/UI Design', 'Product Design', 'User Research'],
    bio: 'Marcus believes in creating user-centered products that are both beautiful and functional. He helps aspiring designers build strong portfolios and design-thinking skills.',
    avatarUrl: getImage('mentor4').imageUrl,
    imageHint: getImage('mentor4').imageHint,
  },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'AI for Everyone',
    platform: 'Coursera',
    url: '#',
    imageUrl: getImage('course1').imageUrl,
    imageHint: getImage('course1').imageHint,
  },
  {
    id: '2',
    title: 'AWS Certified Cloud Practitioner',
    platform: 'Udemy',
    url: '#',
    imageUrl: getImage('course2').imageUrl,
    imageHint: getImage('course2').imageHint,
  },
  {
    id: '3',
    title: 'Google Cybersecurity Certificate',
    platform: 'Coursera',
    url: '#',
    imageUrl: getImage('course3').imageUrl,
    imageHint: getImage('course3').imageHint,
  },
];

export const questions: Question[] = [
  {
    id: '1',
    author: 'Alex (Student)',
    question:
      'What is the best way to start a career in AI if my background is in mathematics, not computer science?',
    timestamp: '2 days ago',
    answers: [
      {
        mentorName: 'Dr. Evelyn Reed',
        mentorTitle: 'Principal AI Scientist',
        answer:
          "That's a great background for AI! I'd recommend starting with a strong Python programming course, then diving into Andrew Ng's Machine Learning course on Coursera. Your math skills will be a huge asset in understanding the theory behind the algorithms. Focus on building a portfolio of small projects.",
        timestamp: '1 day ago',
      },
    ],
  },
  {
    id: '2',
    author: 'Priya (Student)',
    question:
      'Is it better to specialize in one cloud provider (like AWS) or learn multiple?',
    timestamp: '5 days ago',
    answers: [
      {
        mentorName: 'Johnathan Chen',
        mentorTitle: 'Senior Cloud Architect',
        answer:
          "For your first job, it's often best to go deep into one major provider, like AWS or Azure, as most companies are heavily invested in one ecosystem. Get certified! Once you have a solid foundation, learning the concepts of other clouds becomes much easier, as many services are analogous.",
        timestamp: '4 days ago',
      },
    ],
  },
];
