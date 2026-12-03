/**
 * Client Book intake: drops each completed questionnaire into the firm's
 * in-house CRM (the Client Book, a folder in the Reciprocal Wealth SharePoint
 * site) alongside the Wealthbox push. The Client Book app files it on open:
 * it matches the contact by e-mail (or creates a Lead), attaches the answers,
 * adds a dated note and a follow-up task, and files the summary PDF under the
 * firm's naming convention.
 *
 * Writes go through Microsoft Graph with an app registration that is granted
 * Sites.Selected (write) on that one site only. Nothing happens unless all of
 * CLIENT_BOOK_TENANT_ID, CLIENT_BOOK_CLIENT_ID, CLIENT_BOOK_CLIENT_SECRET and
 * CLIENT_BOOK_DRIVE_ID are set, so this ships dark and turns on when the env
 * vars are added in Vercel.
 */

import type { FullScoring } from "@/lib/get-started/scoring";

const GRAPH = "https://graph.microsoft.com/v1.0";

interface ClientBookConfig {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  driveId: string;
  intakePath: string;
}

function config(): ClientBookConfig | null {
  const tenantId = process.env.CLIENT_BOOK_TENANT_ID;
  const clientId = process.env.CLIENT_BOOK_CLIENT_ID;
  const clientSecret = process.env.CLIENT_BOOK_CLIENT_SECRET;
  const driveId = process.env.CLIENT_BOOK_DRIVE_ID;
  if (!tenantId || !clientId || !clientSecret || !driveId) return null;
  return {
    tenantId,
    clientId,
    clientSecret,
    driveId,
    intakePath: process.env.CLIENT_BOOK_INTAKE_PATH || "Client Book/_Data/Intake",
  };
}

export function clientBookConfigured(): boolean {
  return config() !== null;
}

async function token(cfg: ClientBookConfig): Promise<string> {
  const res = await fetch(`https://login.microsoftonline.com/${cfg.tenantId}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      scope: "https://graph.microsoft.com/.default",
    }),
  });
  if (!res.ok) throw new Error(`Client Book token request failed (${res.status})`);
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) throw new Error("Client Book token response had no access_token");
  return json.access_token;
}

async function put(cfg: ClientBookConfig, bearer: string, name: string, body: BodyInit, contentType: string) {
  const path = `${cfg.intakePath}/${name}`.split("/").map(encodeURIComponent).join("/");
  const res = await fetch(
    `${GRAPH}/drives/${cfg.driveId}/root:/${path}:/content?@microsoft.graph.conflictBehavior=rename`,
    { method: "PUT", headers: { Authorization: `Bearer ${bearer}`, "Content-Type": contentType }, body }
  );
  if (!res.ok) throw new Error(`Client Book upload of ${name} failed (${res.status})`);
}

const pad = (n: number) => String(n).padStart(2, "0");

export interface ClientBookIntake {
  submissionId: string;
  submittedAt: Date;
  contact: {
    firstName: string;
    middleName?: string;
    lastName: string;
    email: string;
    phone?: string;
    phoneType?: string;
    address?: { street: string; city: string; state: string; zip: string; country: string };
  };
  questionnaire: Record<string, string>;
  /** "quick" (Quick Risk Check) or "full" (Full Financial Profile). */
  path: "quick" | "full";
  scoring: FullScoring;
  pdf?: Buffer;
}

/** Writes "<date> - <name> - Intake.json" (and the summary PDF beside it). */
export async function pushToClientBook(input: ClientBookIntake): Promise<boolean> {
  const cfg = config();
  if (!cfg) return false;
  const bearer = await token(cfg);
  const d = input.submittedAt;
  // Eastern date, matching the firm's document-date rule for questionnaire summaries.
  const et = new Date(d.toLocaleString("en-US", { timeZone: "America/New_York" }));
  const stamp = `${et.getFullYear()}.${pad(et.getMonth() + 1)}.${pad(et.getDate())}`;
  const who = [input.contact.firstName, input.contact.lastName].filter(Boolean).join(" ").replace(/[\\/:*?"<>|#%]/g, "") || "Website Visitor";
  const base = `${stamp} - ${who} - ${input.submissionId.slice(0, 8)}`;

  const record = {
    schema: "client-book-intake/1",
    source: "reciprocalwealth.com questionnaire",
    submissionId: input.submissionId,
    submittedAt: d.toISOString(),
    contact: input.contact,
    path: input.path,
    questionnaire: input.questionnaire,
    scores: {
      finalRiskScore: input.scoring.finalRiskScore,
      riskProfile: input.scoring.riskProfile.label,
      indicativeEquityAllocation: input.scoring.riskProfile.equity,
    },
    pdf: input.pdf ? `${base} - Summary.pdf` : null,
  };

  if (input.pdf) await put(cfg, bearer, `${base} - Summary.pdf`, new Uint8Array(input.pdf), "application/pdf");
  await put(cfg, bearer, `${base} - Intake.json`, JSON.stringify(record, null, 1), "application/json");
  return true;
}
