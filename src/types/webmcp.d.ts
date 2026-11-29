import React from "react";

declare module "react" {
  interface FormHTMLAttributes<T> extends HTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: boolean | string;
  }

  interface InputHTMLAttributes<T> extends HTMLAttributes<T> {
    toolparamdescription?: string;
    toolparamtitle?: string;
  }

  interface TextareaHTMLAttributes<T> extends HTMLAttributes<T> {
    toolparamdescription?: string;
  }

  interface SelectHTMLAttributes<T> extends HTMLAttributes<T> {
    toolparamdescription?: string;
  }
}

export interface WebMcpToolConfig {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<{
    content: Array<{ type: "text"; text: string }>;
    isError?: boolean;
  }>;
}

export interface WebMcpModelContext {
  registerTool: (tool: WebMcpToolConfig, options?: { signal?: AbortSignal }) => Promise<void> | void;
  getTools?: () => Promise<unknown[]>;
}

declare global {
  interface Navigator {
    modelContext?: WebMcpModelContext;
  }
}
