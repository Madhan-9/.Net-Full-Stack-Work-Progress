export interface Skill {
  skillName: string;
  proficiency: string;
}

export interface Project {
  projectTitle: string;
  technologiesUsed: string;
  description: string;
  githubUrl: string;
}

export interface JobApplication {
  id: number;

  personalInformation: {
    fullName: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    gender: string;
    address: string;
    city: string;
    pinCode: string;
  };

  educationalInformation: {
    qualification: string;
    specialization: string;
    collegeName: string;
    graduationYear: number;
    percentage: number;
  };

  professionalInformation: {
    jobRole: string;
    experienceType: string;
    yearsOfExperience: number | null;
    previousCompany: string;
    expectedSalary: number;
    preferredLocation: string;
    noticePeriod: string;
  };

  skills: Skill[];
  projects: Project[];

  accountInformation: {
    username: string;
  };
}
