export interface NodeContent {
  explanation: string;
  keyPoints: string[];
  codeExample?: string;
  exercise?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface KnowledgeNode {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  position: { x: number; y: number };
  content: NodeContent;
}

export interface KnowledgeEdge {
  from: string;
  to: string;
}

export interface Domain {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
}

export interface LearningProgress {
  [domainId: string]: {
    [nodeId: string]: number; // 0-100 mastery
  };
}
