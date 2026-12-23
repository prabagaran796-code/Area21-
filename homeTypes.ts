export type MomentId = 'happy' | 'relax' | 'quiet' | 'family' | 'friends';
export type AppLang = 'ta' | 'si' | 'en';

export interface MomentOption {
  id: MomentId;
  emoji: string;
  label: Record<AppLang, string>;
  note: Record<AppLang, string>;
}

export interface HomeDishItem {
  id: string;
  name: string;
  price?: number;
  imageUrl?: string;
  soldOut?: boolean;
  isSpecial?: boolean;
  isNew?: boolean;
}
