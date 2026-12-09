"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MessageCircleHeart, Send } from "lucide-react";

export type VisitorNote = {
  _id: string;
  name?: string;
  kind?: "support" | "question";
  message: string;
  _createdAt: string;
};

const TEAM_EMAIL = "contact@hmemsa.org";

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function NotesWall({ notes }: { notes: VisitorNote[] }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState<"support" | "question">("support");
  const [website, setWebsite] = useState(""); // honeypot
  const [state, setState] = useState<
    "idle" | "sending" | "stored" | "emailed" | "error"
  >("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!message.trim()) {
      setError("Please write a note or question first.");
      return;
    }
    setState("sending");
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, kind, website }),
      });
      const data = (await response.json()) as {
        stored?: boolean;
        error?: string;
      };
      if (!response.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setState("error");
        return;
      }
      if (data.stored) {
        setState("stored");
        setMessage("");
        return;
      }
      // No note storage configured yet: hand the note to the visitor's
      // email app, addressed to the team, ready to send.
      const subject =
        kind === "question"
          ? "Question about the Meknes mission"
          : "Note of support for the Meknes mission";
      const lines = [
        message.trim(),
        "",
        name.trim() ? `— ${name.trim()}` : "",
        email.trim() ? `Reply to: ${email.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");
      window.location.href = `mailto:${TEAM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
      setState("emailed");
    } catch {
      setError(
        `We couldn't send that just now. You can email us directly at ${TEAM_EMAIL}.`,
      );
      setState("error");
    }
  }

  return (
    <div>
      <Card className="mt-6">
        <CardContent className="pt-6">
          <p className="text-muted-foreground">
            Notes appear here after a quick review by our team. Your email
            address is never shown — we only use it if you asked a question
            and want a reply.
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="note-name">Your name</Label>
                <Input
                  id="note-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  autoComplete="name"
                  className="h-12 text-base"
                  placeholder="e.g. Fatima"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="note-email">
                  Email <span className="text-muted-foreground">(optional, for replies)</span>
                </Label>
                <Input
                  id="note-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={160}
                  autoComplete="email"
                  className="h-12 text-base"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">This is…</legend>
              <div className="flex flex-wrap gap-3">
                <label
                  className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                    kind === "support"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background hover:bg-muted"
                  }`}
                >
                  <input
                    type="radio"
                    name="note-kind"
                    value="support"
                    checked={kind === "support"}
                    onChange={() => setKind("support")}
                    className="sr-only"
                  />
                  A note of support
                </label>
                <label
                  className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                    kind === "question"
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background hover:bg-muted"
                  }`}
                >
                  <input
                    type="radio"
                    name="note-kind"
                    value="question"
                    checked={kind === "question"}
                    onChange={() => setKind("question")}
                    className="sr-only"
                  />
                  A question
                </label>
              </div>
            </fieldset>

            <div className="space-y-2">
              <Label htmlFor="note-message">Your note or question</Label>
              <Textarea
                id="note-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={1000}
                required
                rows={4}
                className="text-base"
                placeholder="Write a kind word, a dua, or ask us anything about the mission…"
              />
            </div>

            {/* Honeypot — hidden from people, catches simple bots */}
            <div className="hidden" aria-hidden="true">
              <Label htmlFor="note-website">Website</Label>
              <Input
                id="note-website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-destructive">
                {error}
              </p>
            )}
            {state === "stored" && (
              <p role="status" className="text-sm font-medium text-primary">
                Thank you! Your note was received and will appear here after a
                quick review by our team.
              </p>
            )}
            {state === "emailed" && (
              <p role="status" className="text-sm font-medium text-primary">
                Your email app should open with your note ready to send to our
                team — just press Send there. Thank you!
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full sm:w-auto"
              disabled={state === "sending"}
            >
              <Send className="mr-2 h-4 w-4" aria-hidden="true" />
              {state === "sending" ? "Sending…" : "Send note"}
            </Button>
          </form>

          <p className="mt-5 text-sm text-muted-foreground">
            Prefer email? Write to us at{" "}
            <a
              href={`mailto:${TEAM_EMAIL}`}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {TEAM_EMAIL}
            </a>
            . Notes go to the HMEMSA team — we read every one.
          </p>
        </CardContent>
      </Card>

      <div className="mt-8 space-y-4">
        {notes.length === 0 ? (
          <Card>
            <CardContent className="flex items-center gap-3 pt-6">
              <MessageCircleHeart
                className="h-6 w-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="text-muted-foreground">
                Be the first to leave a note — a kind word, a dua, or a
                question for the team.
              </p>
            </CardContent>
          </Card>
        ) : (
          notes.map((note) => (
            <Card key={note._id}>
              <CardContent className="pt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{note.name || "Anonymous"}</p>
                  <Badge variant="secondary">
                    {note.kind === "question" ? "Question" : "Support note"}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(note._createdAt)}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-line text-base leading-relaxed">
                  {note.message}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
