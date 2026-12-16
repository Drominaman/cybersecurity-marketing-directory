// People shown in the About page's "Who we are" section.
// Real people only, with their own wording for the bio. The section is
// hidden until this list has names.
//
// photo: a stylised portrait in public/team/, made with
//   python3 scripts/stylise-portrait.py <original photo> <slug>
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  linkedinUrl?: string;
}

export const team: TeamMember[] = [];

// Outside advisers, shown under the team when this list has names.
export const advisers: TeamMember[] = [];
