// AUTO-GENERATED TypeScript from CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx (gold source).
// Do not edit by hand. Regenerate via scripts/generate_rubric.py when the gold source changes.
// Content: 4 transformation areas -> 14 capabilities -> 6 maturity levels (0-5).

import type { Rubric } from './types';

export const rubric: Rubric = {
  version: 'ai-infra-maturity-v0.4-US',
  source: 'CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx',
  scale: {
    min: 0,
    max: 5,
    tiers: [
      { level: 0, name: 'No AI Readiness' },
      { level: 1, name: 'Experimental, Isolated AI' },
      { level: 2, name: 'Emerging AI Capability' },
      { level: 3, name: 'Structured AI Platform' },
      { level: 4, name: 'Optimized AI Factory' },
      { level: 5, name: 'Autonomous AI Infrastructure' },
    ],
  },
  areas: [
    {
      code: 'INTENT_GOVERNANCE',
      name: 'Intent & Governance',
      capabilities: [
        {
          id: 'strategicIntentAndWorkloadPortfolio',
          name: 'Strategic Intent and Workload Portfolio',
          description: 'Defines where AI creates value, prioritizes use cases, and aligns workloads to business and infrastructure strategy',
          levels: [
            { level: 0, headline: 'No AI strategy; no defined use cases or priorities', detail: 'No linkage to business goals; AI efforts absent or invisible' },
            { level: 1, headline: 'Isolated use cases emerge without enterprise alignment', detail: 'Teams experiment independently; no prioritization or governance' },
            { level: 2, headline: 'Initial prioritization exists but lacks consistency', detail: 'Some coordination exists, but value tracking and alignment are weak' },
            { level: 3, headline: 'Formal AI portfolio aligned to business objectives', detail: 'Use cases mapped to outcomes with governance and ownership defined' },
            { level: 4, headline: 'Portfolio optimized by value, risk, and performance', detail: 'Investment decisions driven by measurable impact and trade-offs' },
            { level: 5, headline: 'Portfolio dynamically adapts based on real-time outcomes', detail: 'Continuous reprioritization based on performance and business signals' },
          ],
        },
        {
          id: 'governanceRiskAndCompliance',
          name: 'Governance, Risk, and Compliance',
          description: 'Establishes policies, controls, and oversight to ensure AI is compliant, secure, and trustworthy',
          levels: [
            { level: 0, headline: 'No AI governance; risks unmanaged and undefined', detail: 'No policies, controls, or accountability for AI-related risks' },
            { level: 1, headline: 'Basic policies exist but are inconsistently applied', detail: 'Governance exists on paper but lacks enforcement and coverage' },
            { level: 2, headline: 'Partial governance with gaps in enforcement', detail: 'Some controls implemented, but risk exposure remains significant' },
            { level: 3, headline: 'Standardized governance across AI lifecycle', detail: 'Policies consistently applied across development and operations' },
            { level: 4, headline: 'Automated compliance and integrated risk controls', detail: 'Controls embedded into platforms with continuous validation' },
            { level: 5, headline: 'Real-time, policy-driven governance across systems', detail: 'Governance dynamically enforced across models, data, and infrastructure' },
          ],
        },
        {
          id: 'dataAndKnowledgeReadinessForAi',
          name: 'Data and Knowledge Readiness for AI',
          description: 'Ensures data is accessible, governed, and structured to support training and inference at scale',
          levels: [
            { level: 0, headline: 'Data fragmented, inaccessible, and not AI-ready', detail: 'No pipelines, poor quality, and limited accessibility' },
            { level: 1, headline: 'Limited preparation; siloed and inconsistent datasets', detail: 'Data exists but lacks structure, integration, and governance' },
            { level: 2, headline: 'Initial pipelines exist but lack governance', detail: 'Data flows are partially enabled but lack quality and lineage' },
            { level: 3, headline: 'Governed data platform supports AI workloads', detail: 'Data is accessible, curated, and aligned to AI use cases' },
            { level: 4, headline: 'Optimized pipelines with lineage and quality controls', detail: 'Data quality, traceability, and automation are enforced' },
            { level: 5, headline: 'Intelligent data layer dynamically manages access', detail: 'Data access and movement optimized based on workload needs' },
          ],
        },
      ],
    },
    {
      code: 'PLATFORM_INFRASTRUCTURE',
      name: 'Platform & Infrastructure',
      capabilities: [
        {
          id: 'facilitiesAndSustainabilityReadiness',
          name: 'Facilities and Sustainability Readiness',
          description: 'Physical infrastructure (power, cooling, space) enabling high-density, sustainable AI workloads',
          levels: [
            { level: 0, headline: 'Facilities not designed for AI workloads', detail: 'Power, cooling, and space constraints limit AI deployment' },
            { level: 1, headline: 'Limited capacity; no AI-specific optimization', detail: 'Infrastructure supports IT but not high-density AI workloads' },
            { level: 2, headline: 'Initial upgrades support basic AI deployments', detail: 'Incremental improvements enable early AI use cases' },
            { level: 3, headline: 'Facilities support scalable AI infrastructure', detail: 'Designed for growth in AI compute and storage demands' },
            { level: 4, headline: 'Energy and cooling optimized for efficiency', detail: 'Sustainability and efficiency integrated into operations' },
            { level: 5, headline: 'Self-optimizing, sustainable infrastructure', detail: 'Infrastructure dynamically adjusts to workload demands' },
          ],
        },
        {
          id: 'networkAndInterconnect',
          name: 'Network and Interconnect',
          description: 'High-performance connectivity enabling distributed AI across on-prem, cloud, and edge',
          levels: [
            { level: 0, headline: 'Network not designed for AI data movement', detail: 'High latency and limited bandwidth constrain workloads' },
            { level: 1, headline: 'Basic connectivity with latency bottlenecks', detail: 'The network supports workloads, but not at the required performance' },
            { level: 2, headline: 'Improved networking but limited scalability', detail: 'Some optimization exists, but lacks end-to-end performance' },
            { level: 3, headline: 'High-speed interconnect supports AI workloads', detail: 'Network enables distributed and scalable AI execution' },
            { level: 4, headline: 'Network optimized for latency and throughput', detail: 'Performance tuned for data-intensive AI workloads' },
            { level: 5, headline: 'Intelligent network dynamically routes workloads', detail: 'Traffic optimized in real time based on workload demand' },
          ],
        },
        {
          id: 'computePlatformReadiness',
          name: 'Compute platform readiness',
          description: 'Availability and orchestration of compute (GPU/CPU) for training and inference',
          levels: [
            { level: 0, headline: 'No AI-capable compute infrastructure', detail: 'No GPUs or orchestration to support AI workloads' },
            { level: 1, headline: 'Limited access to cloud or isolated compute', detail: 'Compute is available, but fragmented and inefficient' },
            { level: 2, headline: 'Initial GPU clusters deployed, not standardized', detail: 'Early investments lack consistency and portability' },
            { level: 3, headline: 'Scalable, standardized compute platform', detail: 'Compute is integrated across environments' },
            { level: 4, headline: 'Optimized compute with orchestration and utilization', detail: 'High utilization and workload scheduling achieved' },
            { level: 5, headline: 'Autonomous compute allocation across environments', detail: 'Compute dynamically assigned based on workload needs' },
          ],
        },
        {
          id: 'storageAndDataMovement',
          name: 'Storage and Data Movement',
          description: 'Data storage and pipelines enabling efficient, secure, and scalable data access',
          levels: [
            { level: 0, headline: 'Storage not designed for AI scale or performance', detail: 'Limited throughput and no pipeline integration' },
            { level: 1, headline: 'Siloed storage with manual data movement', detail: 'Data transfers are slow, manual, and error-prone' },
            { level: 2, headline: 'Initial pipelines exist but lack optimization', detail: 'Data movement enabled but inefficient' },
            { level: 3, headline: 'Integrated storage supports AI workflows', detail: 'Storage aligned with compute and data pipelines' },
            { level: 4, headline: 'Optimized data movement with automation', detail: 'Low-latency, automated pipelines support workloads' },
            { level: 5, headline: 'Intelligent data fabric manages data placement', detail: 'Data dynamically positioned based on usage and cost' },
          ],
        },
      ],
    },
    {
      code: 'ENGINEERING_OPERATIONS',
      name: 'Engineering & Operations',
      capabilities: [
        {
          id: 'inferencePlatformEngineeringOperations',
          name: 'Inference Platform Engineering & Operations',
          description: 'Platforms and practices to deploy, serve, and optimize AI models in production',
          levels: [
            { level: 0, headline: 'No inference platform; models not operationalized', detail: 'Models remain in experimentation without deployment' },
            { level: 1, headline: 'Ad hoc deployment with manual processes', detail: 'Inference exists, but is unreliable and unscalable' },
            { level: 2, headline: 'Basic MLOps practices emerge inconsistently', detail: 'Partial automation but fragmented tooling' },
            { level: 3, headline: 'Standardized inference platform in place', detail: 'Consistent deployment and lifecycle management' },
            { level: 4, headline: 'Optimized inference with scaling and tuning', detail: 'Performance and cost continuously improved' },
            { level: 5, headline: 'Self-optimizing inference with autonomous operations', detail: 'Platform dynamically adapts to workload conditions' },
          ],
        },
        {
          id: 'reliabilityObservabilityLifecycleMonitoring',
          name: 'Reliability, Observability, & Lifecycle Monitoring',
          description: 'Monitoring and lifecycle management ensuring AI systems are reliable, observable, and performant',
          levels: [
            { level: 0, headline: 'No monitoring or lifecycle visibility', detail: 'Failures and performance issues go undetected' },
            { level: 1, headline: 'Basic monitoring with limited insights', detail: 'Visibility exists but lacks depth and context' },
            { level: 2, headline: 'Partial observability; lifecycle gaps remain', detail: 'Monitoring fragmented across tools and layers' },
            { level: 3, headline: 'Integrated monitoring across models and infra', detail: 'End-to-end visibility across AI systems' },
            { level: 4, headline: 'Advanced observability with predictive insights', detail: 'Issues anticipated and proactively addressed' },
            { level: 5, headline: 'Autonomous monitoring with self-healing systems', detail: 'Systems detect and resolve issues automatically' },
          ],
        },
        {
          id: 'peopleOperatingModelServiceManagement',
          name: 'People, Operating Model, & Service Management',
          description: 'Organizational structure, roles, and service model to operate AI as a production capability',
          levels: [
            { level: 0, headline: 'No AI roles or operating model defined', detail: 'No ownership or structure for AI delivery' },
            { level: 1, headline: 'Small teams operate AI in isolation', detail: 'Skills exist but lack coordination and scalability' },
            { level: 2, headline: 'Initial roles defined but not standardized', detail: 'Responsibilities unclear and inconsistently applied' },
            { level: 3, headline: 'Formal operating model with clear ownership', detail: 'Defined roles, processes, and governance' },
            { level: 4, headline: 'Scalable service model supports enterprise AI', detail: 'AI delivered as a service across the organization' },
            { level: 5, headline: 'Adaptive operating model continuously optimized', detail: 'Operating model evolves based on performance and demand' },
          ],
        },
      ],
    },
    {
      code: 'VALUE_ECONOMICS',
      name: 'AI Value Realization & Economics',
      capabilities: [
        {
          id: 'finopsAndInferenceEconomics',
          name: 'FinOps and Inference Economics',
          description: 'Cost visibility, optimization, and efficiency of AI workloads, especially inference',
          levels: [
            { level: 0, headline: 'No visibility into AI costs or usage', detail: 'Spend is uncontrolled and not linked to outcomes' },
            { level: 1, headline: 'Basic cost tracking without optimization', detail: 'Visibility exists, but no active cost management' },
            { level: 2, headline: 'Initial FinOps practices applied inconsistently', detail: 'Some optimization efforts, but not systematic' },
            { level: 3, headline: 'Cost tracked with defined optimization strategies', detail: 'Cost-performance trade-offs actively managed' },
            { level: 4, headline: 'FinOps integrated with performance metrics', detail: 'Cost aligned with usage, value, and efficiency' },
            { level: 5, headline: 'Real-time optimization of cost and efficiency', detail: 'Continuous cost optimization based on demand' },
          ],
        },
        {
          id: 'aiValueMeasurementAttribution',
          name: 'AI Value Measurement & Attribution',
          description: 'Measures and attributes business value generated by AI initiatives',
          levels: [
            { level: 0, headline: 'No measurement of AI business impact', detail: 'Value unknown or assumed without evidence' },
            { level: 1, headline: 'Anecdotal value; no structured metrics', detail: 'Success based on perception, not data' },
            { level: 2, headline: 'Initial KPIs defined but inconsistently tracked', detail: 'Metrics exist but lack reliability and coverage' },
            { level: 3, headline: 'Value measurement aligned to business outcomes', detail: 'KPIs tied to revenue, cost, or risk' },
            { level: 4, headline: 'Attribution models quantify AI contribution', detail: 'Clear linkage between AI and business outcomes' },
            { level: 5, headline: 'Real-time value tracking drives decisions', detail: 'Decisions continuously guided by measurable impact' },
          ],
        },
        {
          id: 'aiPortfolioPerformanceOptimization',
          name: 'AI Portfolio Performance & Optimization',
          description: 'Manages and optimizes the AI portfolio based on value, cost, and performance',
          levels: [
            { level: 0, headline: 'No portfolio view of AI initiatives', detail: 'Initiatives are unmanaged and disconnected' },
            { level: 1, headline: 'Independent initiatives without coordination', detail: 'No prioritization or optimization' },
            { level: 2, headline: 'Basic portfolio visibility with limited control', detail: 'Some oversight but weak governance' },
            { level: 3, headline: 'Portfolio actively managed and prioritized', detail: 'Decisions based on value and alignment' },
            { level: 4, headline: 'Continuous optimization across use cases', detail: 'Portfolio refined based on performance' },
            { level: 5, headline: 'Autonomous portfolio optimization based on outcomes', detail: 'Portfolio dynamically evolves using real-time data' },
          ],
        },
        {
          id: 'aiAdoptionBusinessIntegration',
          name: 'AI Adoption & Business Integration',
          description: 'Embeds AI into business processes to ensure adoption and realization of value',
          levels: [
            { level: 0, headline: 'AI not integrated into business processes', detail: 'No operational impact from AI initiatives' },
            { level: 1, headline: 'Limited adoption in isolated use cases', detail: 'Usage restricted to pilots or niche teams' },
            { level: 2, headline: 'Adoption is growing but inconsistent across teams', detail: 'Uneven usage across business units' },
            { level: 3, headline: 'AI embedded in key business workflows', detail: 'AI supports core processes and decisions' },
            { level: 4, headline: 'Broad enterprise adoption with process redesign', detail: 'Processes redesigned to maximise AI value' },
            { level: 5, headline: 'AI is fully integrated, driving continuous transformation', detail: 'AI embedded across enterprise, enabling new ways of working' },
          ],
        },
      ],
    },
  ],
};
