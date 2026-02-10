export enum AppState {
  WELCOME = 'WELCOME',
  FORM = 'FORM',
  LOADING = 'LOADING',
  STORYBOOK = 'STORYBOOK',
}

export interface StoryConfig {
  name: string;
  age: number;
  gender: 'Boy' | 'Girl' | 'Prefer not to specify';
  artStyles: string[];
  languages: string[];
  storyIdea: string;
  companion: string;
  storyLength: number;
}

export interface StoryPage {
  pageNumber: number;
  text: string;
  translatedText?: string;
  imageUrl: string;
}
