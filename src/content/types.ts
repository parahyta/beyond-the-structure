export type Education = {
  institution: string;
  period: string;
  degree: string;
  academicResult: string;
  focus: string;
};

export type Experience = {
  id: string;
  title: string;
  period: string;
  role: string;
  organization: string;
  responsibilities: readonly string[];
};

export type Achievement = {
  id: string;
  title: string;
  period: string;
  subtitle: string;
  description?: string;
  doi?: string;
};

export type Certification = {
  id: string;
  title: string;
  year: string;
  issuer?: string;
  registration?: string;
};

export type Language = {
  name: string;
  proficiency: string;
};

export type SkillGroup = {
  category: string;
  items: readonly string[];
};
