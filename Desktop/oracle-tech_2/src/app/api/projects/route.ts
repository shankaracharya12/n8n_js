import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

interface Project {
  id: string;
  title: string;
  description: string;
  category?: string;
  tags?: string[];
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt?: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
  }
}

function readProjects(): Project[] {
  ensureDataDir();
  if (!fs.existsSync(PROJECTS_FILE)) {
    return [];
  }
  try {
    const content = fs.readFileSync(PROJECTS_FILE, "utf-8");
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      return parsed as Project[];
    }
    return [];
  } catch {
    return [];
  }
}

function writeProjects(projects: Project[]) {
  ensureDataDir();
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
}

export async function GET() {
  try {
    const projects = readProjects();
    projects.sort((a: Project, b: Project) => {
      const ad = new Date(a.updatedAt ?? a.createdAt).getTime();
      const bd = new Date(b.updatedAt ?? b.createdAt).getTime();
      return bd - ad;
    });
    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      adminEmail,
      adminPassword,
      title,
      description,
      category,
      tags,
      imageUrl,
      liveUrl,
      repoUrl,
      featured,
    } = body as {
      adminEmail?: string;
      adminPassword?: string;
      title?: string;
      description?: string;
      category?: string;
      tags?: string[];
      imageUrl?: string;
      liveUrl?: string;
      repoUrl?: string;
      featured?: boolean;
    };

    const authorized = adminEmail === process.env.ADMIN_EMAIL && adminPassword === process.env.ADMIN_PASSWORD;

    if (!authorized) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      );
    }

    const projects = readProjects();
    const now = new Date().toISOString();
    const newProject: Project = {
      id: Date.now().toString(),
      title,
      description,
      category,
      tags: Array.isArray(tags) ? tags : undefined,
      imageUrl,
      liveUrl,
      repoUrl,
      featured,
      createdAt: now,
      updatedAt: now,
    };

    projects.push(newProject);
    writeProjects(projects);

    return NextResponse.json(
      { message: "Project created", project: newProject },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
