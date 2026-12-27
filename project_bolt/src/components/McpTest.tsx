import { useState } from 'react';

const MCP_ENDPOINT = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/mcp`;

type ToolName = 'list_hot_leads' | 'get_lead_summary' | 'draft_followup';
type Responses = Partial<Record<ToolName, string>>;

type RpcResponse = {
  jsonrpc: '2.0';
  result?: unknown;
  error?: unknown;
};

const TOOL_DETAILS: Array<{ name: ToolName; description: string }> = [
  {
    name: 'list_hot_leads',
    description: 'List leads labelled Hot, newest first, with name, course and phone.',
  },
  {
    name: 'get_lead_summary',
    description: "Given a lead's name, return the saved summary and quality label.",
  },
  {
    name: 'draft_followup',
    description: "Given a lead's name, return the saved WhatsApp follow-up message.",
  },
];

function isRpcResponse(value: unknown): value is RpcResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    (value as { jsonrpc?: unknown }).jsonrpc === '2.0'
  );
}

export default function McpTest() {
  const [leadName, setLeadName] = useState('');
  const [responses, setResponses] = useState<Responses>({});

  const callTool = async (toolName: ToolName) => {
    setResponses((current) => ({ ...current, [toolName]: 'Loading...' }));

    const params = toolName === 'list_hot_leads' ? {} : { name: leadName.trim() };

    try {
      const response = await fetch(MCP_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: Date.now(),
          method: 'tools/call',
          params: { name: toolName, arguments: params },
        }),
      });

      const payload: unknown = await response.json();
      if (!response.ok || !isRpcResponse(payload)) {
        throw new Error('The MCP server returned an invalid response.');
      }

      setResponses((current) => ({
        ...current,
        [toolName]: JSON.stringify(payload, null, 2),
      }));
    } catch {
      setResponses((current) => ({
        ...current,
        [toolName]: JSON.stringify({ error: 'The MCP request could not be completed.' }, null, 2),
      }));
    }
  };

  return (
    <main className="min-h-screen bg-ink-950 px-5 py-12 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="text-sm font-semibold text-neon transition-colors hover:text-white">
          Back to Ironforge
        </a>
        <div className="mt-8">
          <span className="section-label">Developer Tools</span>
          <h1 className="mt-4 font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl">
            MCP <span className="text-neon">Test</span>
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-neutral-400">
            Run each connected tool and inspect its live JSON-RPC response.
          </p>
        </div>

        <label className="mt-10 block max-w-md text-xs font-bold uppercase tracking-wider text-neutral-300">
          Lead name
          <input
            value={leadName}
            onChange={(event) => setLeadName(event.target.value)}
            placeholder="Enter a lead name"
            className="mt-2 w-full rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-neon"
          />
        </label>

        <div className="mt-8 grid gap-5">
          {TOOL_DETAILS.map((tool) => (
            <section key={tool.name} className="rounded-2xl border border-white/10 bg-ink-900 p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-mono text-sm font-bold text-neon">{tool.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{tool.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void callTool(tool.name)}
                  className="btn-primary shrink-0 !px-4 !py-2 !text-xs"
                >
                  Run tool
                </button>
              </div>
              <pre className="mt-5 min-h-20 overflow-x-auto rounded-xl border border-white/5 bg-ink-950 p-4 font-mono text-xs leading-relaxed text-neutral-300">
                {responses[tool.name] ?? 'No response yet.'}
              </pre>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
