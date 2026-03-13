import { UserProfile, Job, MatchResult } from '../types';

export function calculateMatch(user: UserProfile, jobs: Job[]): MatchResult[] {
  const results = jobs.map(job => {
    let score = 0;
    const matchedTags: string[] = [];

    // 1. Job Direction Match (High weight)
    if (job.tags.some(tag => tag.toLowerCase().includes(user.jobDirection.toLowerCase()))) {
      score += 40;
      matchedTags.push(user.jobDirection);
    }

    // 2. City Match
    if (user.preferredCities.includes(job.city)) {
      score += 20;
      matchedTags.push(job.city);
    }

    // 3. Skills Match
    user.skills.forEach(skill => {
      if (job.tags.some(tag => tag.toLowerCase() === skill.toLowerCase()) || 
          job.requirements.some(req => req.toLowerCase().includes(skill.toLowerCase()))) {
        score += 15;
        if (!matchedTags.includes(skill)) matchedTags.push(skill);
      }
    });

    // 4. Major Match (Bonus)
    if (job.description.toLowerCase().includes(user.major.toLowerCase()) || 
        job.requirements.some(req => req.toLowerCase().includes(user.major.toLowerCase()))) {
      score += 10;
      if (!matchedTags.includes(user.major)) matchedTags.push(user.major);
    }

    return { job, score, matchedTags };
  });

  // Sort by score descending and take top 5
  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
