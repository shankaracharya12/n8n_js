import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "submissions.json");

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ submissions: [] }, { status: 200 });
    }

    const fileContent = fs.readFileSync(filePath, "utf-8");
    let submissions = [];
    try {
      submissions = JSON.parse(fileContent);
    } catch (error) {
      console.error("Error parsing submissions file:", error);
      submissions = [];
    }

    // Sort by newest first
    submissions.sort((a: { submittedAt: string }, b: { submittedAt: string }) => 
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
    );

    return NextResponse.json({ submissions }, { status: 200 });
  } catch (error) {
    console.error("Error fetching submissions:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, service, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newSubmission = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      company,
      service,
      message,
      submittedAt: new Date().toISOString(),
    };

    // Define path to data file
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "submissions.json");

    // Ensure directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir);
    }

    // Read existing data
    let submissions = [];
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, "utf-8");
      try {
        submissions = JSON.parse(fileContent);
      } catch (error) {
        console.error("Error parsing submissions file:", error);
        // If file is corrupted, start fresh or handle error. 
        // For now, we'll append to an empty array.
      }
    }

    // Add new submission
    submissions.push(newSubmission);

    // Write back to file
    fs.writeFileSync(filePath, JSON.stringify(submissions, null, 2));

    return NextResponse.json(
      { message: "Submission received successfully", submission: newSubmission },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
