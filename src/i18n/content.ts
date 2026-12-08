import {
  experienceResults as ptResults,
  experienceStories as ptStories,
  featuredRepos as ptRepos,
  milestones as baseMilestones,
  aboutSummary as ptSummary,
  ndaNote as ptNda,
  profile as baseProfile,
  sections as ptSections,
  skillAreas as ptAreas,
  story as ptStory,
  type FeaturedRepo,
  type Milestone,
  type MilestoneId,
  type SkillCategory,
  type StoryStep,
} from '../data/portfolio'
import { en } from './content.en'
import type { Lang } from './store'

export interface Content {
  profile: Omit<typeof baseProfile, 'role' | 'scope' | 'location' | 'education' | 'bio' | 'tagline' | 'cv'> & { role: string; scope: string; location: string; education: string; bio: string; tagline: string; cv: string }
  story: StoryStep[]
  aboutSummary: { title: string; text: string }
  ndaNote: string
  experienceStories: Record<MilestoneId, string[]>
  experienceResults: Record<MilestoneId, string>
  milestones: Milestone[]
  skillAreas: Record<SkillCategory, { title: string; text: string }>
  featuredRepos: FeaturedRepo[]
  sections: ReadonlyArray<{ id: string; label: string }>
}

const pt: Content = {
  profile: baseProfile,
  story: ptStory,
  aboutSummary: ptSummary,
  ndaNote: ptNda,
  experienceStories: ptStories,
  experienceResults: ptResults,
  milestones: baseMilestones,
  skillAreas: ptAreas,
  featuredRepos: ptRepos,
  sections: ptSections,
}

const english: Content = {
  profile: { ...baseProfile, ...en.profile },
  story: en.story,
  aboutSummary: en.aboutSummary,
  ndaNote: en.ndaNote,
  experienceStories: en.experienceStories,
  experienceResults: en.experienceResults,
  milestones: baseMilestones.map((m) => ({ ...m, ...en.milestones[m.id] })),
  skillAreas: en.skillAreas,
  featuredRepos: ptRepos.map((r) => ({ ...r, ...en.repos[r.name] })),
  sections: en.sections,
}

export function getContent(lang: Lang): Content {
  return lang === 'en' ? english : pt
}
