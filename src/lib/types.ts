export type Mentor = {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  bio: string;
  avatarUrl: string;
  imageHint: string;
  rating: number;
};

export type Course = {
  id: string;
  title: string;
  platform: 'Coursera' | 'Udemy' | 'edX';
  url: string;
  imageUrl: string;
  imageHint: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
  logoUrl: string;
  imageHint: string;
};

export type Question = {
  id: string;
  author: string;
  question: string;
  timestamp: string;
  answers: {
    mentorName: string;
    mentorTitle: string;
    answer: string;
    timestamp: string;
  }[];
};
