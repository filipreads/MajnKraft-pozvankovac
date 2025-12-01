export interface InvitationData {
  name: string;
  age: string;
  date: string;
  time: string;
  location: string;
  rsvp: string;
  note: string;
}

export type Variant = 'A' | 'B';

export interface EditorProps {
  data: InvitationData;
  setData: React.Dispatch<React.SetStateAction<InvitationData>>;
  variant: Variant;
  setVariant: (v: Variant) => void;
  onPrint: () => void;
  onCopy: () => void;
  copied: boolean;
}

export interface PreviewProps {
  data: InvitationData;
  variant: Variant;
}