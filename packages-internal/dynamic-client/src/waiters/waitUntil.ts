import { checkExceptions, createWaiter, WaiterState } from "@smithy/core/client";

import type { WaiterDefinition } from "./buildWaiters";

/**
 * Polls with the waiter definition and throws unless the waiter reaches the success state.
 *
 * @internal
 */
export const waitUntil = async (
  waiterName: string,
  definition: WaiterDefinition,
  Command: new (input: any) => any,
  config: any,
  input: any
): Promise<any> => {
  const { acceptors, minDelay = 2, maxDelay = 120 } = definition;
  const evaluators = await compilePaths(waiterName, acceptors);
  const checkState = async (client: any, commandInput: any) => {
    let reason: unknown;
    try {
      const output = await client.send(new Command(commandInput));
      reason = output;
      for (const acceptor of acceptors) {
        if (matchesResponse(acceptor.matcher, evaluators, commandInput, output)) {
          return { state: toState(acceptor.state), reason };
        }
      }
    } catch (exception) {
      reason = exception;
      for (const acceptor of acceptors) {
        if (matchesException(acceptor.matcher, exception)) {
          return { state: toState(acceptor.state), reason };
        }
      }
    }
    return { state: WaiterState.RETRY, reason };
  };
  const result = await createWaiter({ minDelay, maxDelay, ...config }, input, checkState);
  return checkExceptions(result);
};

const DOT_PATH = /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$/;

/**
 * @internal
 */
type Matcher = {
  output?: PathMatcher;
  inputOutput?: PathMatcher;
  success?: boolean;
  errorType?: string;
};

/**
 * @internal
 */
type PathMatcher = { path: string; expected: string; comparator: string };

const toState = (state: string) =>
  state === "success" ? WaiterState.SUCCESS : state === "failure" ? WaiterState.FAILURE : WaiterState.RETRY;

const matchesResponse = (matcher: Matcher, evaluators: Evaluators, input: unknown, output: unknown): boolean => {
  if (matcher.success !== undefined) {
    return matcher.success === true;
  }
  if (matcher.output) {
    return matchesPath(matcher.output, evaluators, output);
  }
  if (matcher.inputOutput) {
    return matchesPath(matcher.inputOutput, evaluators, { input, output });
  }
  return false;
};

const matchesException = (matcher: Matcher, exception: any): boolean => {
  if (matcher.success !== undefined) {
    return matcher.success === false;
  }
  if (matcher.errorType !== undefined) {
    return exception?.name === matcher.errorType;
  }
  return false;
};

/**
 * CAUTION: a path that fails to evaluate is a non-match, as in the generated waiters.
 */
const matchesPath = ({ path, expected, comparator }: PathMatcher, evaluators: Evaluators, data: unknown): boolean => {
  let result: unknown;
  try {
    result = evaluators.get(path)!(data);
  } catch {
    return false;
  }
  switch (comparator) {
    case "stringEquals":
      return result === expected;
    case "booleanEquals":
      return result === (expected === "true");
    case "anyStringEquals":
      return Array.isArray(result) && result.some((value) => value === expected);
    case "allStringEquals":
      return Array.isArray(result) && result.length > 0 && result.every((value) => value === expected);
    default:
      return false;
  }
};

/**
 * The JMESPath interpreter is imported only for a path that is more than member names joined by dots.
 */
const compilePaths = async (waiterName: string, acceptors: WaiterDefinition["acceptors"]): Promise<Evaluators> => {
  const evaluators: Evaluators = new Map();
  for (const { matcher } of acceptors) {
    const path: string | undefined = (matcher.output ?? matcher.inputOutput)?.path;
    if (path === undefined || evaluators.has(path)) {
      continue;
    }
    if (DOT_PATH.test(path)) {
      evaluators.set(path, (data) => get(data, path));
      continue;
    }
    const { compile } = await import("./jmespath.js");
    try {
      evaluators.set(path, compile(path));
    } catch (e) {
      throw new Error(
        `@aws-sdk/dynamic-client - waiter ${waiterName} has an unsupported JMESPath expression: ${path}`,
        {
          cause: e,
        }
      );
    }
  }
  return evaluators;
};

/**
 * @internal
 */
type Evaluators = Map<string, (data: unknown) => unknown>;

const get = (data: unknown, path: string): unknown => {
  let cursor: any = data;
  for (const step of path.split(".")) {
    if (!cursor || typeof cursor !== "object") {
      return undefined;
    }
    cursor = cursor[step];
  }
  return cursor;
};
