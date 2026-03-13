export interface UserProfile {
  name: string;
  education: string;
  major: string;
  preferredCities: string[];
  jobDirection: string;
  skills: string[];
}

export interface Job {
  id: string;
  company: string;
  title: string;
  city: string;
  salary: string;
  tags: string[];
  description: string;
  requirements: string[];
  logo: string;
  postedDate: string;
  companySize: string;
  industry: string;
}

export interface MatchResult {
  job: Job;
  score: number;
  matchedTags: string[];
  status?: 'pending' | 'viewed' | 'interview' | 'rejected' | 'offered';
}
