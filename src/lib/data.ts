// Data access layer for portfolio data
import {
  AUTHOR,
  WORK_EXPERIENCE,
  EDUCATION,
  PROJECTS,
  AI_PROJECTS,
  CLIENT_WEBSITES,
  type Author,
  type WorkExperience,
  type Education,
  type Project,
  type ClientWebsite,
} from "@/constants/portfolio";

export async function getAuthorData(): Promise<Author | null> {
  return AUTHOR;
}

export async function getWorkExperience(): Promise<WorkExperience[]> {
  return WORK_EXPERIENCE;
}

export async function getEducation(): Promise<Education[]> {
  return EDUCATION;
}

export async function getProjects(): Promise<Project[]> {
  return PROJECTS;
}


export async function getAIProjects(): Promise<Project[]> {
  return AI_PROJECTS;
}

export async function getClientWebsites(): Promise<ClientWebsite[]> {
  return CLIENT_WEBSITES;
}
