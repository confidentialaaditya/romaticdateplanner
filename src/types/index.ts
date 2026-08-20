export type MoodId = 
  | 'spoiled'
  | 'feed_me'
  | 'take_me'
  | 'miss_you'
  | 'crazy'
  | 'just_us';

export interface MoodOption {
  id: MoodId;
  emoji: string;
  title: string;
  subtitle: string;
  tag: string;
  bgGradient: string;
  borderAccent: string;
}

export type DateTypeId =
  | 'movie'
  | 'cafe'
  | 'dinner'
  | 'street_food'
  | 'shopping'
  | 'long_drive'
  | 'picnic'
  | 'adventure'
  | 'explore_bbsr'
  | 'just_us'
  | 'surprise'
  | 'custom_idea';

export interface DateTypeOption {
  id: DateTypeId;
  title: string;
  emoji: string;
  badge?: string;
  desc: string;
  iconBg: string;
  isJustUs?: boolean;
}

export interface Place {
  id: string;
  name: string;
  area: string;
  category: DateTypeId[];
  moods: MoodId[];
  rating: number;
  reviewsCount: number;
  vibeTag: string;
  image: string;
  description: string;
  address: string;
  mapsUrl: string;
  openingHours?: string;
  isStaycation?: boolean;
}

export interface DatePlanState {
  mood: MoodId | null;
  dateType: DateTypeId | null;
  selectedDate: string | null; // ISO string YYYY-MM-DD or formatted
  selectedTimePeriod: 'morning' | 'afternoon' | 'evening' | 'night' | null;
  selectedTimeSlot: string | null;
  selectedPlace: Place | null;
  customPlace: string;
  customIdea: string;
  optionalMessage: string;
  isSurpriseItinerary?: boolean;
  surpriseItinerary?: {
    activity: string;
    place: Place | null;
    time: string;
  };
}

export interface ItineraryItem {
  icon: string;
  title: string;
  subtitle: string;
}
