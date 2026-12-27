import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
);

const tools = [
  {
    name: "list_hot_leads",
    description: "List leads labelled Hot, newest first, with name, course and phone.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_lead_summary",
    description: "Given a lead's name, return the saved summary and quality label.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "The lead's name." },
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
  {
    name: "draft_followup",
    description: "Given a lead's name, return the saved WhatsApp follow-up message.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "The lead's name." },
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
] as const;

type JsonRpcId = string | number | null;
type JsonRpcRequest = {
  jsonrpc?: unknown;
  id?: unknown;
  method?: unknown;
  params?: unknown;
};

type LeadNameParams = {
  name?: unknown;
};

type LeadRow = {
  name: string;
  course: string;
  phone: string;
  summary: string;
  quality_label: string;
  whatsapp_followup: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getRequestId(value: unknown): JsonRpcId {
  return typeof value === "string" || typeof value === "number" || value === null ? value : null;
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function rpcError(id: JsonRpcId, code: number, message: string): Response {
  return jsonResponse({ jsonrpc: "2.0", id, error: { code, message } });
}

function toolText(value: unknown, isError = false) {
  return {
    content: [{ type: "text", text: JSON.stringify(value) }],
    ...(isError ? { isError: true } : {}),
  };
}

function getLeadName(params: unknown): string | null {
  if (!isRecord(params) || !isRecord(params.arguments)) return null;
  const name = (params.arguments as LeadNameParams).name;
  return typeof name === "string" && name.trim() ? name.trim() : null;
}

async function listHotLeads() {
  const { data, error } = await supabase
    .from("leads")
    .select("name, course, phone")
    .eq("lead_label", "Hot")
    .order("created_at", { ascending: false });

  if (error) throw new Error("Unable to read leads");
  return data ?? [];
}

async function findLead(name: string): Promise<LeadRow | null> {
  const { data, error } = await supabase
    .from("leads")
    .select("name, course, phone, summary, quality_label, whatsapp_followup")
    .eq("name", name)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw new Error("Unable to read lead");
  return data as LeadRow | null;
}

async function callTool(name: string, params: unknown) {
  if (name === "list_hot_leads") {
    return toolText(await listHotLeads());
  }

  const leadName = getLeadName(params);
  if (!leadName) return toolText({ error: "A lead name is required." }, true);

  const lead = await findLead(leadName);
  if (!lead) return toolText({ error: "Lead not found." }, true);

  if (name === "get_lead_summary") {
    return toolText({ name: lead.name, summary: lead.summary, quality_label: lead.quality_label });
  }

  if (name === "draft_followup") {
    return toolText({ name: lead.name, whatsapp_followup: lead.whatsapp_followup });
  }

  return toolText({ error: "Unknown tool." }, true);
}

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "POST is required." }, 405);
  }

  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) return rpcError(null, -32600, "Invalid request.");

    const requestBody = body as JsonRpcRequest;
    const id = getRequestId(requestBody.id);
    if (requestBody.jsonrpc !== "2.0" || typeof requestBody.method !== "string") {
      return rpcError(id, -32600, "Invalid request.");
    }

    if (requestBody.method === "initialize") {
      return jsonResponse({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-06-18",
          capabilities: { tools: {} },
          serverInfo: { name: "ironforge-mcp", version: "1.0.0" },
        },
      });
    }

    if (requestBody.method === "tools/list") {
      return jsonResponse({ jsonrpc: "2.0", id, result: { tools } });
    }

    if (requestBody.method === "tools/call") {
      if (!isRecord(requestBody.params) || typeof requestBody.params.name !== "string") {
        return rpcError(id, -32602, "A tool name is required.");
      }

      const result = await callTool(requestBody.params.name, requestBody.params);
      return jsonResponse({ jsonrpc: "2.0", id, result });
    }

    return rpcError(id, -32601, "Method not found.");
  } catch (error) {
    console.error("MCP request failed", error);
    return rpcError(null, -32603, "Internal server error.");
  }
});
