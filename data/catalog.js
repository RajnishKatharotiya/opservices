export const serviceCategories = [
  { id: "all", label: "All offers" },
  { id: "project", label: "Project work" },
  { id: "connectivity", label: "Connectivity" },
  { id: "recurring", label: "Monthly care" },
  { id: "premium", label: "Premium niche" }
];

export const services = [
  {
    id: "hybrid-readiness",
    category: "project",
    name: "Hybrid Readiness Assessment",
    eyebrow: "Best first step",
    summary:
      "A fixed-scope review that turns messy infrastructure questions into a clear 30/60/90 plan.",
    description:
      "Topology review, firewall review, server inventory, risk register, diagram, and prioritized remediation roadmap for one site or one small hybrid environment.",
    launchPrice: 2500,
    priceUnit: "project",
    priceBand: "CAD 1,500-4,500",
    timeline: "5-10 business days",
    deliverables: [
      "Topology diagram",
      "Risk register",
      "Quick wins",
      "30/60/90 roadmap"
    ],
    outcomes: [
      "See what should stay local, move to AWS, or be hardened first",
      "Get a board-friendly remediation plan instead of a loose task list",
      "Create a clean starting point for fixed-fee implementation"
    ]
  },
  {
    id: "fortinet-edge",
    category: "project",
    name: "Fortinet Secure Edge Deployment",
    eyebrow: "Firewall and segmentation",
    summary:
      "Deploy or clean up the perimeter so internet handoffs, VLANs, VPNs, and rulebases are understandable.",
    description:
      "Internet handoff, VLAN/NAT/VPN setup, rulebase cleanup, hardening, config backup, logging, and handover documentation.",
    launchPrice: 5200,
    priceUnit: "project",
    priceBand: "CAD 2,500-8,500",
    timeline: "1-3 change windows",
    deliverables: [
      "Hardened FortiGate baseline",
      "Rulebase cleanup",
      "Config backup",
      "Change notes"
    ],
    outcomes: [
      "Reduce firewall drift and risky unknown rules",
      "Make maintenance windows calmer with rollback notes",
      "Give internal IT a documented, supportable edge"
    ]
  },
  {
    id: "rack-server",
    category: "project",
    name: "Rack and Server Bring-Up",
    eyebrow: "Hands-on infrastructure",
    summary:
      "Turn a rack, server shipment, or colo move into a documented production-ready handover.",
    description:
      "Rack/stack, cable plan, port mapping, switch/firewall handoff, out-of-band setup, validation, and final handover docs.",
    launchPrice: 3800,
    priceUnit: "project",
    priceBand: "CAD 1,800-6,500",
    timeline: "1-2 site visits",
    deliverables: [
      "Cable and port map",
      "OOB access checklist",
      "Validation report",
      "Handover docs"
    ],
    outcomes: [
      "Know exactly what is plugged in where",
      "Bring hardware online without improvising in production",
      "Create documentation before the first emergency"
    ]
  },
  {
    id: "aws-vpn",
    category: "connectivity",
    name: "AWS VPN and Basic Hybrid Setup",
    eyebrow: "Cloud-to-site foundation",
    summary:
      "Build a stable site-to-site AWS connection with route design, security alignment, and a runbook.",
    description:
      "Site-to-site VPN, route design, security groups/NACL coordination, failover test, and support runbook.",
    launchPrice: 4200,
    priceUnit: "project",
    priceBand: "CAD 3,000-5,500",
    timeline: "1-2 weeks",
    deliverables: [
      "VPN configuration",
      "Route design",
      "Failover test",
      "Operations runbook"
    ],
    outcomes: [
      "Connect AWS without treating the network as an afterthought",
      "Make routing and security boundaries explicit",
      "Give app teams a stable path between local and cloud systems"
    ]
  },
  {
    id: "direct-connect-bgp",
    category: "connectivity",
    name: "Direct Connect and BGP Integration",
    eyebrow: "Private AWS connectivity",
    summary:
      "Plan and execute Direct Connect/BGP with partner coordination, route policy, testing, and rollback.",
    description:
      "Direct Connect planning, LOA-CFA coordination, VIF/BGP design, route policy, testing, rollback plan, and handover docs.",
    launchPrice: 8500,
    priceUnit: "project",
    priceBand: "CAD 6,000-12,000",
    timeline: "2-5 weeks",
    deliverables: [
      "DX/BGP design",
      "Partner coordination",
      "Route policy",
      "Rollback plan"
    ],
    outcomes: [
      "Move high-value workloads onto predictable private connectivity",
      "Keep carrier, colo, and AWS responsibilities clear",
      "Reduce cutover risk with tested routing and rollback"
    ]
  },
  {
    id: "low-latency",
    category: "premium",
    name: "Low-Latency and Multicast Integration",
    eyebrow: "Referral-only niche",
    summary:
      "Specialized carrier handoff, BGP auth, multicast delivery, and validation for production windows.",
    description:
      "Carrier handoff, BGP auth, multicast delivery, low-latency validation, and strict maintenance-window execution.",
    launchPrice: 11000,
    priceUnit: "project",
    priceBand: "CAD 7,500-15,000",
    timeline: "Scoped by dependency",
    deliverables: [
      "Carrier handoff map",
      "BGP validation",
      "Multicast testing",
      "Window report"
    ],
    outcomes: [
      "Give niche network workflows the discipline they deserve",
      "Align vendors before the change window starts",
      "Protect production systems with tight scope and rollback"
    ]
  },
  {
    id: "monitoring-only",
    category: "recurring",
    name: "Monitoring Only",
    eyebrow: "Light monthly guardrail",
    summary:
      "Monitoring, alerting, config backups, and a monthly review for one firewall and up to two servers/devices.",
    description:
      "One firewall plus up to two servers or equivalent network devices, with alerting, config backups, and monthly review.",
    launchPrice: 800,
    priceUnit: "month",
    priceBand: "CAD 600-1,000/month",
    timeline: "Monthly",
    deliverables: [
      "Alert review",
      "Config backups",
      "Monthly notes",
      "Risk watchlist"
    ],
    outcomes: [
      "Catch infrastructure drift before it becomes an outage",
      "Keep a lightweight record of change and risk",
      "Avoid a full MSP contract when you only need monitoring"
    ]
  },
  {
    id: "managed-care",
    category: "recurring",
    name: "Managed Infrastructure Care",
    eyebrow: "Most practical retainer",
    summary:
      "Monthly care for one firewall plus up to four servers/devices, including patching, backup checks, and change hours.",
    description:
      "Patching, backup checks, monthly report, and four included change hours for one firewall plus up to four infrastructure devices.",
    launchPrice: 2100,
    priceUnit: "month",
    priceBand: "CAD 1,500-2,800/month",
    timeline: "Monthly",
    deliverables: [
      "Patch review",
      "Backup checks",
      "Monthly report",
      "4 change hours"
    ],
    outcomes: [
      "Keep core infrastructure maintained without hiring full time",
      "Reserve monthly change capacity for the work that always appears",
      "Give leadership a simple report on risk, backups, and changes"
    ]
  },
  {
    id: "co-managed-ops",
    category: "recurring",
    name: "Co-Managed Hybrid Operations",
    eyebrow: "For AWS-connected estates",
    summary:
      "Ongoing vendor coordination, planned changes, documentation upkeep, and eight included hours.",
    description:
      "Support for AWS-connected or multi-site environments with vendor coordination, planned changes, docs upkeep, and eight included hours.",
    launchPrice: 4200,
    priceUnit: "month",
    priceBand: "CAD 3,000-5,500/month",
    timeline: "Monthly",
    deliverables: [
      "Vendor coordination",
      "Planned changes",
      "Docs upkeep",
      "8 included hours"
    ],
    outcomes: [
      "Get specialist depth without replacing your internal IT team",
      "Keep AWS, network, and colo tasks moving together",
      "Make every month more documented than the last"
    ]
  }
];

export const bundles = [
  {
    id: "secure-edge-starter",
    name: "Secure Edge Starter",
    tagline: "Firewall clarity plus a clean first-month operating rhythm.",
    serviceIds: ["hybrid-readiness", "fortinet-edge", "monitoring-only"],
    bundlePrice: 6900,
    priceUnit: "bundle",
    bestFor: "SMBs with a Fortinet edge, messy rules, or a recent ISP/firewall change",
    highlights: [
      "Assessment first, then prioritized Fortinet cleanup",
      "Monitoring-only first month included",
      "Handover package for internal IT or MSP partners"
    ]
  },
  {
    id: "rack-to-cloud",
    name: "Rack-to-Cloud Launch",
    tagline: "Bring hardware online and connect it to AWS with less guesswork.",
    serviceIds: ["hybrid-readiness", "rack-server", "aws-vpn"],
    bundlePrice: 8950,
    priceUnit: "bundle",
    bestFor: "Teams setting up a new rack, local server footprint, or first AWS hybrid path",
    highlights: [
      "Rack documentation and AWS routing designed together",
      "Validation checklist before production handover",
      "Practical runbook for support teams"
    ]
  },
  {
    id: "direct-connect-ready",
    name: "Direct Connect Ready",
    tagline: "A controlled path from colo or site infrastructure into private AWS connectivity.",
    serviceIds: ["hybrid-readiness", "rack-server", "direct-connect-bgp"],
    bundlePrice: 12500,
    priceUnit: "bundle",
    bestFor: "Software, data, or operations teams moving beyond internet VPN",
    highlights: [
      "DX, BGP, rack, and provider dependencies handled as one plan",
      "Route policy and rollback included",
      "Third-party colo, cross-connect, and carrier fees kept separate"
    ]
  }
];

export const regions = [
  "Toronto",
  "Mississauga",
  "Brampton",
  "Vaughan",
  "Markham",
  "Hamilton",
  "Kitchener-Waterloo",
  "Southern Ontario"
];

export const hourlyRates = [
  {
    label: "Remote Engineering",
    price: "CAD 135-160/hour",
    note: "Scheduled design, documentation, and planned change work"
  },
  {
    label: "On-Site GTA Engineering",
    price: "CAD 150-190/hour",
    note: "Rack, firewall, server, and carrier handoff work on location"
  },
  {
    label: "After-Hours or Incident Work",
    price: "CAD 195-275/hour",
    note: "Nights, weekends, change windows, and best-effort emergency response"
  }
];
