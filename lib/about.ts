// People shown in the About page's "Who we are" section.
// Add real people only, with their own wording for the bio. The section
// shows the line about who runs the directory until this list has names.
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  linkedinUrl?: string;
}

export const team: TeamMember[] = [];

// Outside advisers, shown under the team when this list has names.
export const advisers: TeamMember[] = [];
