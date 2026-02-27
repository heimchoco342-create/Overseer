// The fundamental unit of execution
export interface IRunnable {
  id: string;
  run(input: any): Promise<any>;
  abort(): void;
}

// Represents a capability (e.g., "WebSearch", "CodeExecution")
export interface ISkill extends IRunnable {
  name: string;
  schema: object; // Zod schema for input validation
}

// Represents an intelligent agent
export interface IAgent extends IRunnable {
  name: string;
  role: string;
  skills: ISkill[];
  subAgents: IAgent[];
  
  onThink(callback: (thought: string) => void): void;
  onAction(callback: (action: string) => void): void;
}

// Abstract Base Classes
export abstract class AbstractAgent implements IAgent {
  constructor(
    public id: string,
    public name: string,
    public role: string,
    public skills: ISkill[] = [],
    public subAgents: IAgent[] = []
  ) {}

  abstract run(input: any): Promise<any>;
  
  abort(): void {
    console.log(`Agent ${this.name} aborted.`);
  }

  onThink(callback: (thought: string) => void): void {}
  onAction(callback: (action: string) => void): void {}
}
