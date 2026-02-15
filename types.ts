
export type SegmentStatus = 'active' | 'discarded' | 'locked';

export interface TranscriptSegment {
  id: string;
  text: string;
  status: SegmentStatus;
  timestamp: number;
}

export interface TechnicalSchema {
  tables?: Array<{ name: string; fields: string[] }>;
  api_endpoints?: Array<{ path: string; method: string; description: string }>;
  config?: Record<string, any>;
}

export interface LiveSpecData {
  transcript_segments: TranscriptSegment[];
  parking_lot: string[];
  technical_schema: TechnicalSchema;
}

export interface AppState {
  data: LiveSpecData;
  isListening: boolean;
  isParkingLotOpen: boolean;
  error: string | null;
}
