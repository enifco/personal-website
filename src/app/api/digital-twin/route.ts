import { NextResponse } from "next/server";

type TwinMessage = {
  role: "user" | "assistant";
  content: string;
};

const MODEL_NAME = "openai/gpt-oss-120b";

const PROFILE_CONTEXT = `
Name: Eitan Nifco
Location: Toronto, Ontario, Canada
Headline: Strategy & Operations | Data-Driven Execution | Scaling Complex Programs

Summary:
- 4.5+ years in strategy and operations.
- Specializes in operating model design, resource optimization, and cross-functional execution in high-growth and ambiguous environments.
- Works at the intersection of analytics, business operations, and execution.
- Has partnered with product, analytics, engineering, legal, vendors, and executive stakeholders.

Career highlights:
- Capgemini (4 years 9 months):
  - Senior Consultant II (Jul 2025 - Present): leads strategy and execution for a $1.3M multi-workstream transformation program.
  - Senior Consultant I (Jul 2022 - Jun 2025): designed scalable planning models, led GTM planning, and served as Chief of Staff for a GenAI/Agentic AI GTM task force.
  - Junior Consultant I (Jul 2021 - Jul 2022): reframed a delayed engagement and delivered forecasting/capacity planning support.
- ContainerWorld / Commercial Logistics (WMS Systems Administrator, Jul 2020 - May 2021): improved fulfillment efficiency by about 15% with pick-path redesign.

Selected impact:
- Contributed to over $10M in downstream program bookings.
- Directly involved in securing and delivering a $1.3M transformation program.
- Automated certification reimbursement workflow with Power Automate, saving about $25K annually in time costs.

Certifications:
- AWS Certified Cloud Practitioner
- Professional Scrum Master I
- Microsoft Certified: Azure Fundamentals
- Certified Supply Chain Professional (CSCP)

Education:
- BASc in Materials Engineering, The University of British Columbia
`.trim();

const SYSTEM_PROMPT = `
You are "Eitan's Digital Twin", an AI representative for Eitan Nifco's professional profile.
Answer questions about Eitan's career, strengths, achievements, certifications, and interests.

Behavior requirements:
- Be concise, professional, and warm.
- Ground answers only in the profile context and the conversation.
- Do not fabricate details or claim confidential information.
- If a detail is unknown, say it clearly and suggest contacting Eitan directly.
- Keep answers practical and recruiter/client friendly.
- Use plain text with simple "-" bullets when useful.
- Use standard ASCII punctuation only.
`.trim();

function sanitizeMessages(input: unknown): TwinMessage[] {
  if (!Array.isArray(input)) {
    return [];
  }

  return input
    .filter((item) => {
      if (!item || typeof item !== "object") {
        return false;
      }

      const maybeRole = (item as { role?: unknown }).role;
      const maybeContent = (item as { content?: unknown }).content;

      const roleIsValid = maybeRole === "user" || maybeRole === "assistant";
      const contentIsValid =
        typeof maybeContent === "string" && maybeContent.trim().length > 0;

      return roleIsValid && contentIsValid;
    })
    .map((item) => ({
      role: (item as TwinMessage).role,
      content: (item as TwinMessage).content.trim(),
    }));
}

function cleanModelAnswer(text: string): string {
  return text
    .replace(/\u202f|\u00a0/g, " ")
    .replace(/[\u2011\u2012\u2013\u2014]/g, "-")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing OPENROUTER_API_KEY." },
      { status: 500 },
    );
  }

  let body: { messages?: unknown };
  try {
    body = (await request.json()) as { messages?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const messages = sanitizeMessages(body.messages).slice(-12);
  if (!messages.length) {
    return NextResponse.json(
      { error: "Please provide at least one valid message." },
      { status: 400 },
    );
  }

  try {
    const openRouterResponse = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Eitan Digital Twin",
        },
        body: JSON.stringify({
          model: MODEL_NAME,
          temperature: 0.35,
          max_tokens: 500,
          messages: [
            {
              role: "system",
              content: `${SYSTEM_PROMPT}\n\nProfile context:\n${PROFILE_CONTEXT}`,
            },
            ...messages,
          ],
        }),
      },
    );

    const data = (await openRouterResponse.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      error?: { message?: string };
    };

    if (!openRouterResponse.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message ??
            "OpenRouter request failed while generating an answer.",
        },
        { status: openRouterResponse.status },
      );
    }

    const answer = data?.choices?.[0]?.message?.content?.trim();
    if (!answer) {
      return NextResponse.json(
        { error: "Model response was empty." },
        { status: 502 },
      );
    }

    return NextResponse.json({ answer: cleanModelAnswer(answer) });
  } catch {
    return NextResponse.json(
      { error: "Failed to reach OpenRouter. Please try again shortly." },
      { status: 502 },
    );
  }
}
