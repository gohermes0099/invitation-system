export interface InvitationData {
  // Core
  id: string;
  templateId: string;
  
  // Names & Event
  names: string;
  eventTitle: string;
  formattedDate: string;
  targetDate?: string;
  dressCode?: string;
  
  // Media
  heroImage?: string;
  photos?: string[];
  music?: string;
  
  // Content
  personalMessage?: string;
  hostName?: string;
  
  // Location
  location?: {
    name: string;
    address: string;
    embedUrl?: string;
  };
  
  // RSVP
  rsvpDeadline?: string;
  
  // Program
  program?: {
    time: string;
    activity: string;
    location?: string;
  }[];
}

export interface RSVPData {
  name: string;
  email: string;
  attendance: 'yes' | 'no' | 'maybe';
  numberOfGuests: number;
  dietaryRestrictions?: string;
  songSuggestion?: string;
}

export interface TemplateComponentProps {
  data: InvitationData;
  onRsvpSubmit?: (rsvp: RSVPData) => void;
}
