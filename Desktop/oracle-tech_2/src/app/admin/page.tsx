"use client";

import { useState, useEffect } from "react";
import { useSession, signIn } from "next-auth/react";

interface Submission {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  submittedAt: string;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const [view, setView] = useState<"login" | "forgot_password" | "reset_password">("login");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // OTP Flow states
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectCategory, setProjectCategory] = useState("");
  const [projectTags, setProjectTags] = useState("");
  const [projectImageUrl, setProjectImageUrl] = useState("");
  const [projectLiveUrl, setProjectLiveUrl] = useState("");
  const [projectRepoUrl, setProjectRepoUrl] = useState("");
  const [projectFeatured, setProjectFeatured] = useState(false);
  const [projectSubmitting, setProjectSubmitting] = useState(false);
  const [projectError, setProjectError] = useState("");
  const [projectSuccess, setProjectSuccess] = useState("");

  // If signed in with Google via NextAuth, auto-authenticate
  useEffect(() => {
    if (status === "authenticated" && (session?.user?.email === "oracletech222@gmail.com" || session?.user?.role === "admin")) {
      setIsAuthenticated(true);
      fetchSubmissions();
    }
  }, [status, session]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        setIsAuthenticated(true);
        fetchSubmissions();
      } else {
        const data = await response.json();
        setError(data.error || "Login failed");
      }
    } catch {
      setError("An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setSuccessMessage("OTP sent to your email");
        setView("reset_password");
      } else {
        await response.json();
        setError("Failed to send OTP");
      }
    } catch {
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp, newPassword }),
      });

      if (response.ok) {
        setSuccessMessage("Password reset successfully. Please login.");
        setView("login");
        setPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setOtp("");
      } else {
        await response.json();
        setError("Failed to reset password");
      }
    } catch {
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/contact");
      if (response.ok) {
        const data = await response.json();
        setSubmissions(data.submissions);
      }
    } catch {
      console.error("Failed to fetch submissions");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail("");
    setPassword("");
    setSubmissions([]);
  };
  
  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setProjectSubmitting(true);
    setProjectError("");
    setProjectSuccess("");
    try {
      const tagsArray = projectTags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminEmail: email,
          adminPassword: password,
          title: projectTitle,
          description: projectDescription,
          category: projectCategory || undefined,
          tags: tagsArray.length ? tagsArray : undefined,
          imageUrl: projectImageUrl || undefined,
          liveUrl: projectLiveUrl || undefined,
          repoUrl: projectRepoUrl || undefined,
          featured: projectFeatured,
        }),
      });

      if (response.ok) {
        await response.json();
        setProjectSuccess("Project created successfully");
        setProjectTitle("");
        setProjectDescription("");
        setProjectCategory("");
        setProjectTags("");
        setProjectImageUrl("");
        setProjectLiveUrl("");
        setProjectRepoUrl("");
        setProjectFeatured(false);
      } else {
        const data = await response.json();
        setProjectError(data.error || "Failed to create project");
      }
    } catch {
      setProjectError("An error occurred");
    } finally {
      setProjectSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-[calc(100vh-200px)] items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8 rounded-3xl border border-zinc-800 bg-zinc-900/40 p-8 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          
          {/* Header */}
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-50">
              {view === "login" && "Admin Access"}
              {view === "forgot_password" && "Reset Password"}
              {view === "reset_password" && "Set New Password"}
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              {view === "login" && "Enter your email and password to view submissions"}
              {view === "forgot_password" && "Enter your email to receive an OTP"}
              {view === "reset_password" && "Enter the OTP and your new password"}
            </p>
          </div>

          {/* Login Form */}
          {view === "login" && (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-600 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-600 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  required
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setView("forgot_password");
                    setError("");
                    setSuccessMessage("");
                  }}
                  className="text-xs text-red-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {error && (
                <div className="rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-400">
                  {error}
                </div>
              )}
               {successMessage && (
                <div className="rounded-lg bg-green-500/10 p-3 text-center text-sm text-green-400">
                  {successMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-red-500 px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_0_20px_rgba(248,113,113,0.55)] transition hover:bg-red-400 disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-zinc-800" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-zinc-900/40 px-2 text-zinc-400">Or</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => signIn("google")}
                className="w-full rounded-full bg-white px-6 py-3 text-sm font-medium tracking-wide text-zinc-900 transition hover:bg-zinc-200"
              >
                Continue with Google
              </button>
            </form>
          )}

          {/* Forgot Password Form */}
          {view === "forgot_password" && (
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-600 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  required
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setView("login");
                    setError("");
                    setSuccessMessage("");
                  }}
                  className="text-xs text-zinc-400 hover:text-white"
                >
                  Back to Login
                </button>
              </div>

              {error && (
                <div className="rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-400">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-red-500 px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_0_20px_rgba(248,113,113,0.55)] transition hover:bg-red-400 disabled:opacity-50"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </form>
          )}

          {/* Reset Password Form */}
          {view === "reset_password" && (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  OTP Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-600 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  placeholder="Enter 6-digit code"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-600 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-600 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  required
                />
              </div>

              <div className="flex justify-end">
                 <button
                  type="button"
                  onClick={() => {
                    setView("login");
                    setError("");
                    setSuccessMessage("");
                  }}
                  className="text-xs text-zinc-400 hover:text-white"
                >
                  Cancel
                </button>
              </div>

              {error && (
                <div className="rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-400">
                  {error}
                </div>
              )}
               {successMessage && (
                <div className="rounded-lg bg-green-500/10 p-3 text-center text-sm text-green-400">
                  {successMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-red-500 px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_0_20px_rgba(248,113,113,0.55)] transition hover:bg-red-400 disabled:opacity-50"
              >
                {loading ? "Resetting Password..." : "Reset Password"}
              </button>
            </form>
          )}

        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            View and manage contact form submissions and projects
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={fetchSubmissions}
            className="rounded-full border border-zinc-700 px-4 py-2 text-xs font-medium uppercase tracking-wider text-zinc-300 transition hover:bg-zinc-800"
          >
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-medium uppercase tracking-wider text-red-300 transition hover:bg-red-500/20"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="mb-6 text-lg font-semibold text-zinc-50">Add New Project</h2>
        <form onSubmit={handleCreateProject} className="space-y-6">
          {projectError && (
            <div className="rounded-2xl border border-red-500/60 bg-red-500/20 p-4 text-sm text-red-200">
              {projectError}
            </div>
          )}
          {projectSuccess && (
            <div className="rounded-2xl border border-green-500/60 bg-green-500/20 p-4 text-sm text-green-200">
              {projectSuccess}
            </div>
          )}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Title *
              </label>
              <input
                type="text"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                required
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                placeholder="Project title"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Category
              </label>
              <input
                type="text"
                value={projectCategory}
                onChange={(e) => setProjectCategory(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                placeholder="e.g., Software"
              />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
              Description *
            </label>
            <textarea
              rows={5}
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              required
              className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
              placeholder="Describe the project"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={projectTags}
                onChange={(e) => setProjectTags(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                placeholder="nextjs, node, cloud"
              />
            </div>
            <div className="flex items-center gap-3 pt-8">
              <input
                id="featured"
                type="checkbox"
                checked={projectFeatured}
                onChange={(e) => setProjectFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-700 bg-zinc-950/50 text-red-500 focus:ring-red-500"
              />
              <label htmlFor="featured" className="text-sm text-zinc-300">Featured</label>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Image URL
              </label>
              <input
                type="url"
                value={projectImageUrl}
                onChange={(e) => setProjectImageUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Live URL
              </label>
              <input
                type="url"
                value={projectLiveUrl}
                onChange={(e) => setProjectLiveUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                placeholder="https://example.com"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Repo URL
              </label>
              <input
                type="url"
                value={projectRepoUrl}
                onChange={(e) => setProjectRepoUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 focus:border-red-500/60 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                placeholder="https://github.com/org/repo"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={projectSubmitting}
            className="w-full rounded-full bg-red-500 px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_0_20px_rgba(248,113,113,0.55)] transition hover:bg-red-400 sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {projectSubmitting ? "Saving..." : "Add Project"}
          </button>
        </form>
      </div>
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="mb-6 text-lg font-semibold text-zinc-50">
          Recent Submissions ({submissions.length})
        </h2>

        {loading ? (
          <div className="py-12 text-center text-sm text-zinc-500">
            Loading submissions...
          </div>
        ) : submissions.length === 0 ? (
          <div className="py-12 text-center text-sm text-zinc-500">
            No submissions found.
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((submission) => (
              <div
                key={submission.id}
                className="group rounded-2xl border border-zinc-800 bg-zinc-950/50 p-6 transition hover:border-zinc-700"
              >
                <div className="grid gap-6 md:grid-cols-[1fr,2fr]">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Contact
                      </span>
                      <p className="mt-1 font-medium text-zinc-50">
                        {submission.name}
                      </p>
                      <a
                        href={`mailto:${submission.email}`}
                        className="block text-sm text-red-400 hover:underline"
                      >
                        {submission.email}
                      </a>
                      {submission.phone && (
                        <p className="text-sm text-zinc-400">
                          {submission.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Date
                      </span>
                      <p className="mt-1 text-sm text-zinc-400">
                        {new Date(submission.submittedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-zinc-800 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                    <div className="flex gap-8">
                      {submission.company && (
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                            Company
                          </span>
                          <p className="mt-1 text-sm text-zinc-300">
                            {submission.company}
                          </p>
                        </div>
                      )}
                      {submission.service && (
                        <div>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                            Service Interest
                          </span>
                          <p className="mt-1 text-sm text-zinc-300">
                            {submission.service}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                        Message
                      </span>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-zinc-300">
                        {submission.message}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
