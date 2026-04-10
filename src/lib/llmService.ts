// src/lib/llmService.ts

// The strict structure we expect the LLM to return
export interface InsightifyResponse {
  summary: {
    title: string;
    description: string;
    tags: string[];
  };
  learningCurve: Array<{
    startTime: string;
    label: 'Context' | 'Core Concept' | 'High Density';
    title: string;
    height: string;
  }>;
  flashcards: Array<{ front: string; back: string }>;
}

export const analyzeVideoBackend = async (url: string, apiKey?: string): Promise<InsightifyResponse> => {
  // ---------------------------------------------------------
  // FUTURE API INTEGRATION GOES HERE:
  // 1. Fetch YouTube Transcript (via a serverless function)
  // 2. Fetch the Master Prompt
  // 3. const response = await fetch('https://api.openai.com/v1/chat/completions', { ... })
  // 4. return JSON.parse(response.choices[0].message.content)
  // ---------------------------------------------------------

  console.log(`Simulating backend processing for: ${url}`);
  
  // Simulate network latency & AI processing time (3 seconds)
  await new Promise(resolve => setTimeout(resolve, 3000));

  // Return the strictly structured mock data
  return {
    summary: {
      title: "The Macroeconomics of SaaS",
      description: "This video breaks down the core mechanisms of value-based pricing in modern B2B software, explaining why traditional cost-plus models fail and how to anchor price to measurable customer ROI.",
      tags: ["#SaaS", "#Economics", "#PricingStrategy"]
    },
    learningCurve: [
      { startTime: "0:00", label: "Context", title: "The Hook", height: "h-[30%]" },
      { startTime: "2:15", label: "Core Concept", title: "Value Metrics", height: "h-[60%]" },
      { startTime: "5:30", label: "High Density", title: "The Math (Review!)", height: "h-[90%]" },
      { startTime: "8:45", label: "Core Concept", title: "Case Studies", height: "h-[50%]" },
      { startTime: "12:00", label: "Context", title: "Summary", height: "h-[20%]" },
    ],
    flashcards: [
      { front: "What is a 'Value Metric'?", back: "The unit of exchange by which you price your product (e.g., 'per user', 'per transaction')." },
      { front: "Why does cost-plus pricing fail in SaaS?", back: "Because the marginal cost of software approaches zero, leaving massive value on the table." },
      { front: "What is LTV/CAC?", back: "Lifetime Value to Customer Acquisition Cost ratio. A key indicator of business health." }
    ]
  };
};