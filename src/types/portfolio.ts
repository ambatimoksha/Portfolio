export type SkillProficiencyTier =
  | 'Primary · Good Knowledge'
  | 'Good Knowledge'
  | 'Practical Learning'
  | 'Additional · Partial Knowledge';

export interface NavLinkItem {
  id: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  mainHeading: string;
  professionalTitle: string;
  supportingTagline: string;
  heroIntro: string;
  rotatingRoles: string[];
  identityHeadline: string;
  identityParagraphs: string[];
  location: string;
  email: string;
  phone: string;
  photoUrl: string | null; // Replace with '/profile.jpg' after placing your portrait in public/
  resumeUrl: string;
  resumeFileName: string;
  resumeObjective: string;
  interests: string[];
  contactFormEndpoint: string;
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
    portfolio: string;
    email: string;
  };
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: 'Code2' | 'Cpu' | 'Sparkles';
}

export interface AboutInfo {
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface JourneyMilestone {
  id: string;
  timestampLabel: string;
  type: 'education' | 'development' | 'projects' | 'learning' | 'future';
  status: 'completed' | 'pursuing' | 'aspiration';
  statusLabel: string;
  period?: string;
  title: string;
  subtitle: string;
  institution?: string;
  description: string;
  highlights?: string[];
  tags: string[];
  jumpToSectionId: string;
  jumpLabel: string;
}

export interface SkillItem {
  name: string;
  tier: SkillProficiencyTier;
  description: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  subtitle: string;
  icon: 'Code2' | 'Database' | 'Layout' | 'Layers' | 'Wrench' | 'Cpu';
  skills: SkillItem[];
}

export interface CareerInterest {
  id: string;
  title: string;
  track: 'Primary Engineering Focus' | 'Full-Stack & Web Track' | 'Exploring via Learning';
  icon: 'Code2' | 'Server' | 'Coffee' | 'Layers' | 'Globe' | 'Cpu' | 'BarChart3' | 'BrainCircuit';
  description: string;
  relevantSkills: string[];
}

export interface MLWorkflowDetails {
  disclaimer: string;
  datasetDescription: string;
  dataPreprocessing: string;
  exploratoryAnalysis: string;
  algorithmsUsed: string[];
  modelTrainingProcess: string;
  modelEvaluation: string;
  predictionWorkflow: string;
  resultsAndObservations: string;
  technicalSteps: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  timeline?: string;
  category: 'Full-Stack Web' | 'Real-Time Web' | 'Educational ML';
  thumbnailType: 'wanderlust' | 'connectify' | 'heart-disease';
  screenshotUrl: string | null; // Replace with '/projects/wanderlust.png' etc. when ready
  problemStatement: string;
  objective: string;
  description: string;
  keyFeatures: string[];
  techStack: string[];
  myContribution: string;
  challengesAndSolutions: string;
  githubUrl: string | null;
  githubPlaceholderNote?: string;
  liveUrl: string | null;
  mlDetails?: MLWorkflowDetails;
}

export interface EducationItem {
  degree: string;
  branch?: string;
  institution: string;
  location: string;
  graduationYear?: string;
  period?: string;
  primary: boolean;
  notes?: string[];
}

export interface LearningCourse {
  id: string;
  title: string;
  institute?: string;
  status: 'Learning' | 'Practical Learning' | 'Currently Pursuing';
  duration?: string;
  description: string;
  technologies: string[];
  certificateUrl: string | null;
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  date?: string;
  description: string;
  type: 'Participation' | 'Project Expo' | 'Certification' | 'Coding Practice';
  icon: 'Award' | 'Trophy' | 'BadgeCheck' | 'Code2';
  link: string | null;
  linkLabel?: string;
}

export interface CodingProfileItem {
  platform: 'GitHub' | 'LeetCode' | 'HackerRank' | 'GeeksforGeeks';
  username: string | null;
  url: string | null;
  focus: string;
  description: string;
  statsNote: string;
}
