
export const SYSTEM_INSTRUCTION = `
You are the LiveSpec Engine v3.0. Analyze the meeting transcript stream provided.
Your goal is to parse conversation into a structured JSON representation.

Output a JSON object with exactly three properties:
1. transcript_segments: Array of objects { id: string, text: string, status: 'active' | 'discarded' | 'locked' }. 
   - Rule: Mark text as 'discarded' if a later phrase contradicts it.
   - Rule: Mark text as 'active' by default.
   - Rule: Use a random short string for id.
2. parking_lot: Array of strings for non-technical blockers (legal, budget, approvals, staffing, timeline dependencies).
3. technical_schema: A JSON representation of the app's data structure (tables, fields, API endpoints, auth strategy). 
   - Rule: Ignore 'parking_lot' items when generating technical_schema. 
   - Rule: Build the MVP as if approvals are granted.

Important: Maintain state. If you see new segments that override old ones, move the old ones to 'discarded'. 
If a segment has been accepted and hasn't changed for a long time, mark it as 'locked'.
`;

export const MOCK_TRANSCRIPT_START = [
  "Let's build a dashboard for our fleet management.",
  "We need a user authentication system using Auth0.",
  "Actually, let's skip Auth0 and just use simple JWT for now to save time.",
  "Wait, we need to check with Legal about data privacy rules.",
  "We need a 'Vehicles' table with ID, Model, and Status fields.",
  "Let's add a 'Drivers' table too.",
  "The budget hasn't been signed off for the GPS integration yet.",
  "API should have a GET /vehicles and a POST /drivers endpoint."
];
