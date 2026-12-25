export type Theme = 'dark' | 'light';

export interface Project {
  id: string;
  agentNumber: number;
  title: string;
  category: string;
  description: string;
  oneLiner?: string;
  overview?: string;
  architectureImage?: string;
  architectureExplanation?: string;
  howItWorks?: {
    step: string;
    title: string;
    description: string;
  }[];
  technologyLine?: string;
  outputImages?: {
    url: string;
    title?: string;
    caption?: string;
  }[];
  notionUrl?: string;
  loomUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
  demoModeNote?: string;
  statusNote?: string;
  engineeringNotes?: string[];
  codeAvailabilityNote?: string;
  engagementNote?: string;
  isFlagship?: boolean;
  images: string[];
  mockupSlides: {
    title: string;
    description: string;
    metrics: string;
  }[];
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  iconName: 'repurposing' | 'outreach' | 'scraping';
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  badge: string;
}

export interface ClientTier {
  tier: string;
  description: string;
  deliverables: string[];
}

export interface AuthState {
  isAuthenticated: boolean;
  user: {
    name: string;
    email: string;
    avatarUrl: string;
    provider: 'google' | 'github';
  } | null;
  accessToken: string | null;
}

/** How far a build has actually got. Shown on every card so nothing is overstated. */
export type BuildStatus = 'completed' | 'in-progress' | 'concept' | 'client-deployed';

export type StageState = 'built' | 'planned';

export type TriggerKind = 'Webhook' | 'Schedule' | 'Chat message' | 'Form' | 'Email' | 'Sheet change' | 'Manual';

export interface ShowcaseWorkflow {
  name: string;
  trigger: TriggerKind;
  /** What this workflow does, in one or two plain sentences. */
  does: string;
  ai?: string;
  state: StageState;
}

export interface ShowcaseEntry {
  /** Also the video file name: src/videos/<id>.mp4 */
  id: string;
  kind: 'demo' | 'project';
  number: number;
  title: string;
  category: string;
  status: BuildStatus;
  oneLiner: string;
  problem: string;
  /** Plain statement of where this build is and where it is not. */
  honestyNote: string;
  workflows: ShowcaseWorkflow[];
  humanApproval: string;
  dataStore: string;
  ownerView: string;
  stack: string[];
  /** Id of an existing case study in PROJECTS, if one exists. */
  legacyId?: string;
  githubUrl?: string;
  liveUrl?: string;
}
