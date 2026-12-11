import type { ProjectItem } from '../data/portfolioData';

interface ProjectSchematicProps {
  type: ProjectItem['schematicType'];
}

export function ProjectSchematic({ type }: ProjectSchematicProps) {
  switch (type) {
    case 'governance':
      return (
        <svg
          viewBox="0 0 420 170"
          className="w-full h-full"
          role="img"
          aria-label="AI governance and adversarial evaluation architecture diagram"
        >
          <rect width="420" height="170" fill="#112F27" />
          <g stroke="#215145" strokeWidth="1" opacity="0.65">
            <line x1="0" y1="42" x2="420" y2="42" />
            <line x1="0" y1="85" x2="420" y2="85" />
            <line x1="0" y1="128" x2="420" y2="128" />
            <line x1="105" y1="0" x2="105" y2="170" />
            <line x1="210" y1="0" x2="210" y2="170" />
            <line x1="315" y1="0" x2="315" y2="170" />
          </g>
          {/* Left node: AI Inventory */}
          <rect x="28" y="54" width="96" height="62" rx="8" fill="#183E34" stroke="#D2E6DC" strokeOpacity="0.35" />
          <text x="42" y="79" fill="#FAF7F2" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            AI Inventory
          </text>
          <text x="42" y="98" fill="#D2E6DC" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            LLM &amp; MCP Agents
          </text>
          {/* Center node: Risk & Red Team */}
          <rect x="158" y="38" width="112" height="94" rx="8" fill="#FAF7F2" />
          <circle cx="250" cy="56" r="7" fill="#EE4D2B" />
          <text x="172" y="62" fill="#141A17" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Risk Engine
          </text>
          <text x="172" y="83" fill="#36403B" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            NIST AI RMF
          </text>
          <text x="172" y="99" fill="#36403B" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            EU AI Act · ISO 42001
          </text>
          <text x="172" y="116" fill="#EE4D2B" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            Adversarial Suite
          </text>
          {/* Right node: Audit */}
          <rect x="304" y="54" width="88" height="62" rx="8" fill="#183E34" stroke="#D2E6DC" strokeOpacity="0.35" />
          <text x="318" y="79" fill="#FAF7F2" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Audit Trail
          </text>
          <text x="318" y="98" fill="#D2E6DC" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Tamper-Evident
          </text>
          {/* Connectors */}
          <path d="M124 85 L154 85" stroke="#EE4D2B" strokeWidth="2" />
          <path d="M270 85 L300 85" stroke="#D2E6DC" strokeWidth="1.75" />
        </svg>
      );

    case 'ledger':
      return (
        <svg
          viewBox="0 0 420 170"
          className="w-full h-full"
          role="img"
          aria-label="Multi-currency financial reconciliation flow diagram"
        >
          <rect width="420" height="170" fill="#E4F0EA" />
          {/* Three source streams */}
          <rect x="28" y="26" width="106" height="32" rx="6" fill="#FFFFFF" stroke="#183E34" strokeOpacity="0.18" />
          <text x="42" y="46" fill="#141A17" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Payment Gateways
          </text>
          <rect x="28" y="69" width="106" height="32" rx="6" fill="#FFFFFF" stroke="#183E34" strokeOpacity="0.18" />
          <text x="42" y="89" fill="#141A17" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Internal Ledger
          </text>
          <rect x="28" y="112" width="106" height="32" rx="6" fill="#FFFFFF" stroke="#183E34" strokeOpacity="0.18" />
          <text x="42" y="132" fill="#141A17" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Bank Settlements
          </text>

          {/* Convergence lines */}
          <path d="M134 42 L176 85 M134 85 L176 85 M134 128 L176 85" stroke="#183E34" strokeWidth="1.5" strokeOpacity="0.55" />

          {/* Matching Engine */}
          <rect x="176" y="46" width="114" height="78" rx="10" fill="#112F27" />
          <circle cx="272" cy="64" r="6" fill="#EE4D2B" />
          <text x="190" y="75" fill="#FAF7F2" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            FastAPI Engine
          </text>
          <text x="190" y="94" fill="#D2E6DC" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Deterministic Match
          </text>
          <text x="190" y="110" fill="#D2E6DC" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            NGN · USD · GBP
          </text>

          {/* Output branches */}
          <path d="M290 72 L316 56 M290 98 L316 114" stroke="#183E34" strokeWidth="1.5" strokeOpacity="0.6" />
          <rect x="316" y="38" width="78" height="36" rx="6" fill="#FFFFFF" stroke="#183E34" strokeOpacity="0.2" />
          <text x="328" y="60" fill="#183E34" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Reconciled
          </text>
          <rect x="316" y="96" width="78" height="36" rx="6" fill="#FFFFFF" stroke="#EE4D2B" strokeOpacity="0.45" />
          <text x="328" y="118" fill="#EE4D2B" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Exceptions
          </text>
        </svg>
      );

    case 'triage':
      return (
        <svg
          viewBox="0 0 420 170"
          className="w-full h-full"
          role="img"
          aria-label="Voice-first code-switched clinical intake triage diagram"
        >
          <rect width="420" height="170" fill="#F3EFE7" />
          {/* Waveform bars */}
          <g fill="#183E34">
            {[28, 38, 48, 58, 68, 78, 88, 98, 108].map((x, i) => {
              const heights = [24, 46, 32, 62, 42, 70, 36, 52, 26];
              const h = heights[i];
              return (
                <rect
                  key={x}
                  x={x}
                  y={85 - h / 2}
                  width="5"
                  height={h}
                  rx="2.5"
                  fill={i === 5 ? '#EE4D2B' : '#183E34'}
                />
              );
            })}
          </g>
          <text x="28" y="142" fill="#5D6963" fontSize="9.5" fontWeight="500" fontFamily="DM Sans, sans-serif">
            Code-Switched Speech
          </text>

          <path d="M124 85 L154 85" stroke="#183E34" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Structured Extraction Card */}
          <rect x="156" y="34" width="128" height="102" rx="8" fill="#FFFFFF" stroke="#E6E0D6" strokeWidth="1.2" />
          <text x="170" y="56" fill="#141A17" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Structured Intake
          </text>
          <text x="170" y="76" fill="#36403B" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Symptoms · Duration
          </text>
          <text x="170" y="93" fill="#36403B" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Severity · Red Flags
          </text>
          <text x="170" y="114" fill="#183E34" fontSize="9.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            Sahara + Gemini
          </text>

          <path d="M284 85 L312 85" stroke="#EE4D2B" strokeWidth="1.8" />

          {/* Human Review Gate */}
          <rect x="312" y="48" width="82" height="74" rx="8" fill="#112F27" />
          <circle cx="378" cy="64" r="5" fill="#EE4D2B" />
          <text x="324" y="83" fill="#FAF7F2" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Urgency
          </text>
          <text x="324" y="100" fill="#D2E6DC" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            + Human Gate
          </text>
        </svg>
      );

    case 'voice':
    default:
      return (
        <svg
          viewBox="0 0 420 170"
          className="w-full h-full"
          role="img"
          aria-label="Voice intent to deterministic security gateway architecture"
        >
          <rect width="420" height="170" fill="#183E34" />
          {/* Left: Spoken Intent */}
          <rect x="26" y="50" width="98" height="70" rx="8" fill="#112F27" stroke="#D2E6DC" strokeOpacity="0.3" />
          <text x="40" y="79" fill="#FAF7F2" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Voice Intent
          </text>
          <text x="40" y="98" fill="#D2E6DC" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            AssemblyAI Parse
          </text>

          {/* Hard Security Boundary Wall */}
          <line x1="154" y1="22" x2="154" y2="148" stroke="#EE4D2B" strokeWidth="2.5" strokeDasharray="5 4" />

          {/* Center: Policy Gateway */}
          <rect x="176" y="40" width="118" height="90" rx="10" fill="#FAF7F2" />
          <text x="190" y="66" fill="#141A17" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Security Gateway
          </text>
          <text x="190" y="86" fill="#36403B" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            RBAC Verification
          </text>
          <text x="190" y="103" fill="#36403B" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Policy &amp; Risk Gate
          </text>
          <circle cx="276" cy="112" r="6" fill="#EE4D2B" />

          {/* Right: Authorized Execution */}
          <path d="M124 85 L176 85 M294 85 L318 85" stroke="#D2E6DC" strokeWidth="1.6" />
          <rect x="318" y="50" width="76" height="70" rx="8" fill="#112F27" stroke="#D2E6DC" strokeOpacity="0.3" />
          <text x="331" y="79" fill="#FAF7F2" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Action
          </text>
          <text x="331" y="98" fill="#D2E6DC" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            Authorized
          </text>
        </svg>
      );
  }
}
