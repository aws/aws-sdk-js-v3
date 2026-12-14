/**
 * Evaluates a JMESPath expression. Supports the syntax and the `length` and
 * `contains` functions that the Smithy waiter code generator supports.
 *
 * @param expression - the JMESPath expression.
 * @param data - the value the expression is evaluated against.
 *
 * @returns the result, with `null` for a missing value.
 *
 * @internal
 */
export function search(expression: string, data: unknown): unknown {
  return compile(expression)(data);
}

/**
 * Parses a JMESPath expression.
 *
 * @param expression - the JMESPath expression.
 *
 * @returns a function that evaluates the expression against a value.
 *
 * @throws SyntaxError for invalid or unsupported syntax.
 *
 * @internal
 */
export function compile(expression: string): (data: unknown) => unknown {
  let tree = parsed.get(expression);
  if (!tree) {
    tree = new Parser(tokenize(expression), expression).parse();
    parsed.set(expression, tree);
  }
  const compiled = tree;
  return (data) => interpret(compiled, data);
}

/**
 * @internal
 */
type Node =
  | { type: "current" }
  | { type: "field"; name: string }
  | { type: "literal"; value: unknown }
  | { type: "index"; index: number }
  | { type: "subexpression"; left: Node; right: Node }
  | { type: "pipe"; left: Node; right: Node }
  | { type: "projection"; left: Node; right: Node }
  | { type: "valueProjection"; left: Node; right: Node }
  | { type: "filterProjection"; left: Node; right: Node; condition: Node }
  | { type: "flatten"; child: Node }
  | { type: "comparator"; operator: ComparatorToken; left: Node; right: Node }
  | { type: "and"; left: Node; right: Node }
  | { type: "or"; left: Node; right: Node }
  | { type: "not"; child: Node }
  | { type: "multiSelectList"; items: Node[] }
  | { type: "function"; name: string; args: Node[] };

/**
 * @internal
 */
type ComparatorToken = "eq" | "ne" | "lt" | "lte" | "gt" | "gte";

/**
 * @internal
 */
type TokenType =
  | ComparatorToken
  | "eof"
  | "identifier"
  | "quoted"
  | "literal"
  | "number"
  | "dot"
  | "star"
  | "lbracket"
  | "rbracket"
  | "lbrace"
  | "lparen"
  | "rparen"
  | "comma"
  | "colon"
  | "flatten"
  | "filter"
  | "pipe"
  | "or"
  | "and"
  | "not"
  | "current"
  | "expref"
  | "rbrace";

/**
 * @internal
 */
interface Token {
  type: TokenType;
  value?: unknown;
}

/**
 * @internal
 */
const parsed = new Map<string, Node>();

/**
 * Binding powers from the JMESPath grammar. A token below 10 ends a projection.
 *
 * @internal
 */
const BINDING_POWER: Record<TokenType, number> = {
  eof: 0,
  identifier: 0,
  quoted: 0,
  literal: 0,
  number: 0,
  rbracket: 0,
  rparen: 0,
  rbrace: 0,
  comma: 0,
  colon: 0,
  current: 0,
  expref: 0,
  pipe: 1,
  or: 2,
  and: 3,
  eq: 5,
  gt: 5,
  lt: 5,
  gte: 5,
  lte: 5,
  ne: 5,
  flatten: 9,
  star: 20,
  filter: 21,
  dot: 40,
  not: 45,
  lbrace: 50,
  lbracket: 55,
  lparen: 60,
};

/**
 * @internal
 */
const IDENTIFIER_START = /[A-Za-z_]/;

/**
 * @internal
 */
const IDENTIFIER_PART = /[A-Za-z0-9_]/;

/**
 * @internal
 */
function tokenize(expression: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  const scanUntil = (quote: string): string => {
    const start = ++i;
    while (i < expression.length && expression[i] !== quote) {
      i += expression[i] === "\\" ? 2 : 1;
    }
    if (i >= expression.length) {
      throw new SyntaxError(`JMESPath expression has an unterminated ${quote}: ${expression}`);
    }
    return expression.slice(start, i++);
  };

  while (i < expression.length) {
    const char = expression[i];
    const next = expression[i + 1];
    if (char === " " || char === "\t" || char === "\n" || char === "\r") {
      i++;
    } else if (IDENTIFIER_START.test(char)) {
      const start = i++;
      while (i < expression.length && IDENTIFIER_PART.test(expression[i])) {
        i++;
      }
      tokens.push({ type: "identifier", value: expression.slice(start, i) });
    } else if (char === "-" || (char >= "0" && char <= "9")) {
      const start = i++;
      while (i < expression.length && expression[i] >= "0" && expression[i] <= "9") {
        i++;
      }
      tokens.push({ type: "number", value: Number(expression.slice(start, i)) });
    } else if (char === '"') {
      tokens.push({ type: "quoted", value: JSON.parse(`"${scanUntil('"')}"`) });
    } else if (char === "'") {
      tokens.push({ type: "literal", value: scanUntil("'").replace(/\\'/g, "'") });
    } else if (char === "`") {
      const text = scanUntil("`").replace(/\\`/g, "`");
      let value: unknown;
      try {
        value = JSON.parse(text);
      } catch {
        value = JSON.parse(`"${text.trim()}"`);
      }
      tokens.push({ type: "literal", value });
    } else if (char === "[") {
      if (next === "?") {
        tokens.push({ type: "filter" });
        i += 2;
      } else if (next === "]") {
        tokens.push({ type: "flatten" });
        i += 2;
      } else {
        tokens.push({ type: "lbracket" });
        i++;
      }
    } else if (char === "|") {
      tokens.push({ type: next === "|" ? "or" : "pipe" });
      i += next === "|" ? 2 : 1;
    } else if (char === "&") {
      tokens.push({ type: next === "&" ? "and" : "expref" });
      i += next === "&" ? 2 : 1;
    } else if (char === "!") {
      tokens.push({ type: next === "=" ? "ne" : "not" });
      i += next === "=" ? 2 : 1;
    } else if (char === "=" && next === "=") {
      tokens.push({ type: "eq" });
      i += 2;
    } else if (char === "<" || char === ">") {
      const type = char === "<" ? "lt" : "gt";
      tokens.push({ type: next === "=" ? (`${type}e` as ComparatorToken) : type });
      i += next === "=" ? 2 : 1;
    } else {
      const single: Record<string, TokenType> = {
        ".": "dot",
        "*": "star",
        "]": "rbracket",
        "{": "lbrace",
        "}": "rbrace",
        "(": "lparen",
        ")": "rparen",
        ",": "comma",
        ":": "colon",
        "@": "current",
      };
      if (!Object.prototype.hasOwnProperty.call(single, char)) {
        throw new SyntaxError(`JMESPath expression has an unexpected ${char} at ${i}: ${expression}`);
      }
      tokens.push({ type: single[char] });
      i++;
    }
  }
  tokens.push({ type: "eof" });
  return tokens;
}

/**
 * A Pratt parser for the JMESPath grammar.
 *
 * @internal
 */
class Parser {
  private position = 0;

  public constructor(
    private readonly tokens: Token[],
    private readonly source: string
  ) {}

  public parse(): Node {
    const tree = this.expression(0);
    this.match("eof");
    return tree;
  }

  private expression(rbp: number): Node {
    let left = this.nud(this.advance());
    while (rbp < BINDING_POWER[this.peek().type]) {
      left = this.led(this.advance(), left);
    }
    return left;
  }

  private nud(token: Token): Node {
    switch (token.type) {
      case "literal":
        return { type: "literal", value: token.value };
      case "identifier":
      case "quoted":
        return { type: "field", name: token.value as string };
      case "star":
        return { type: "valueProjection", left: CURRENT, right: this.projectionRight(BINDING_POWER.star) };
      case "filter":
        return this.led(token, CURRENT);
      case "flatten":
        return this.led(token, CURRENT);
      case "not":
        return { type: "not", child: this.expression(BINDING_POWER.not) };
      case "lparen": {
        const inner = this.expression(0);
        this.match("rparen");
        return inner;
      }
      case "current":
        return CURRENT;
      case "lbracket":
        if (this.peek().type === "number" || this.peek().type === "colon") {
          return this.index(CURRENT);
        }
        if (this.peek().type === "star" && this.tokens[this.position + 1].type === "rbracket") {
          this.advance();
          this.advance();
          return { type: "projection", left: CURRENT, right: this.projectionRight(BINDING_POWER.star) };
        }
        return this.multiSelectList();
      default:
        throw this.unsupported(token);
    }
  }

  private led(token: Token, left: Node): Node {
    switch (token.type) {
      case "dot":
        if (this.peek().type === "star") {
          this.advance();
          return { type: "valueProjection", left, right: this.projectionRight(BINDING_POWER.dot) };
        }
        return { type: "subexpression", left, right: this.dotRight(BINDING_POWER.dot) };
      case "pipe":
        return { type: "pipe", left, right: this.expression(BINDING_POWER.pipe) };
      case "or":
        return { type: "or", left, right: this.expression(BINDING_POWER.or) };
      case "and":
        return { type: "and", left, right: this.expression(BINDING_POWER.and) };
      case "lparen": {
        if (left.type !== "field") {
          throw new SyntaxError(`JMESPath expression calls something that is not a function: ${this.source}`);
        }
        const args: Node[] = [];
        while (this.peek().type !== "rparen") {
          args.push(this.expression(0));
          if (this.peek().type === "comma") {
            this.advance();
          }
        }
        this.match("rparen");
        if (left.name !== "length" && left.name !== "contains") {
          throw new SyntaxError(`JMESPath function ${left.name} is not supported: ${this.source}`);
        }
        return { type: "function", name: left.name, args };
      }
      case "filter": {
        const condition = this.expression(0);
        this.match("rbracket");
        return {
          type: "filterProjection",
          left,
          condition,
          right: this.projectionRight(BINDING_POWER.filter),
        };
      }
      case "flatten":
        return {
          type: "projection",
          left: { type: "flatten", child: left },
          right: this.projectionRight(BINDING_POWER.flatten),
        };
      case "eq":
      case "ne":
      case "lt":
      case "lte":
      case "gt":
      case "gte":
        return {
          type: "comparator",
          operator: token.type,
          left,
          right: this.expression(BINDING_POWER[token.type]),
        };
      case "lbracket":
        if (this.peek().type === "number" || this.peek().type === "colon") {
          return { type: "subexpression", left, right: this.index(CURRENT) };
        }
        this.match("star");
        this.match("rbracket");
        return { type: "projection", left, right: this.projectionRight(BINDING_POWER.star) };
      default:
        throw this.unsupported(token);
    }
  }

  private index(left: Node): Node {
    const token = this.advance();
    if (token.type !== "number" || this.peek().type !== "rbracket") {
      throw new SyntaxError(`JMESPath slices are not supported: ${this.source}`);
    }
    this.advance();
    const index: Node = { type: "index", index: token.value as number };
    return left === CURRENT ? index : { type: "subexpression", left, right: index };
  }

  private multiSelectList(): Node {
    const items: Node[] = [];
    while (this.peek().type !== "rbracket") {
      items.push(this.expression(0));
      if (this.peek().type === "comma") {
        this.advance();
      }
    }
    this.match("rbracket");
    return { type: "multiSelectList", items };
  }

  private dotRight(rbp: number): Node {
    const type = this.peek().type;
    if (type === "identifier" || type === "quoted" || type === "star") {
      return this.expression(rbp);
    }
    if (type === "lbracket") {
      this.advance();
      return this.multiSelectList();
    }
    throw this.unsupported(this.peek());
  }

  private projectionRight(rbp: number): Node {
    const type = this.peek().type;
    if (BINDING_POWER[type] < 10) {
      return CURRENT;
    }
    if (type === "lbracket" || type === "filter") {
      return this.expression(rbp);
    }
    if (type === "dot") {
      this.advance();
      return this.dotRight(rbp);
    }
    throw this.unsupported(this.peek());
  }

  private peek(): Token {
    return this.tokens[this.position];
  }

  private advance(): Token {
    return this.tokens[this.position++];
  }

  private match(type: TokenType): void {
    const token = this.advance();
    if (token.type !== type) {
      throw this.unsupported(token);
    }
  }

  private unsupported(token: Token): SyntaxError {
    return new SyntaxError(`JMESPath expression is not supported near ${token.type}: ${this.source}`);
  }
}

/**
 * @internal
 */
const CURRENT: Node = { type: "current" };

/**
 * @internal
 */
function interpret(node: Node, value: unknown): unknown {
  switch (node.type) {
    case "current":
      return value;
    case "field":
      return isObject(value) && hasOwn(value, node.name) ? (value[node.name] ?? null) : null;
    case "literal":
      return node.value;
    case "index": {
      if (!Array.isArray(value)) {
        return null;
      }
      return value[node.index < 0 ? value.length + node.index : node.index] ?? null;
    }
    case "subexpression":
      return interpret(node.right, interpret(node.left, value));
    case "pipe":
      return interpret(node.right, interpret(node.left, value));
    case "projection": {
      const base = interpret(node.left, value);
      return Array.isArray(base) ? collect(base, node.right) : null;
    }
    case "valueProjection": {
      const base = interpret(node.left, value);
      return isObject(base) ? collect(Object.values(base), node.right) : null;
    }
    case "filterProjection": {
      const base = interpret(node.left, value);
      if (!Array.isArray(base)) {
        return null;
      }
      return collect(
        base.filter((element) => !isFalse(interpret(node.condition, element))),
        node.right
      );
    }
    case "flatten": {
      const base = interpret(node.child, value);
      return Array.isArray(base) ? base.flatMap((element) => (Array.isArray(element) ? element : [element])) : null;
    }
    case "comparator":
      return compare(node.operator, interpret(node.left, value), interpret(node.right, value));
    case "and": {
      const left = interpret(node.left, value);
      return isFalse(left) ? left : interpret(node.right, value);
    }
    case "or": {
      const left = interpret(node.left, value);
      return isFalse(left) ? interpret(node.right, value) : left;
    }
    case "not":
      return isFalse(interpret(node.child, value));
    case "multiSelectList":
      return value === null ? null : node.items.map((item) => interpret(item, value));
    case "function":
      return call(
        node.name,
        node.args.map((arg) => interpret(arg, value))
      );
  }
}

/**
 * @internal
 */
function collect(elements: unknown[], right: Node): unknown[] {
  const results: unknown[] = [];
  for (const element of elements) {
    const result = interpret(right, element);
    if (result !== null) {
      results.push(result);
    }
  }
  return results;
}

/**
 * @internal
 */
function call(name: string, args: unknown[]): unknown {
  if (name === "length") {
    const [subject] = args;
    if (typeof subject === "string" || Array.isArray(subject)) {
      return subject.length;
    }
    if (isObject(subject)) {
      return Object.keys(subject).length;
    }
    throw new TypeError("JMESPath length() expects a string, array, or object.");
  }
  const [subject, search] = args;
  if (Array.isArray(subject)) {
    return subject.some((element) => deepEqual(element, search));
  }
  if (typeof subject === "string" && typeof search === "string") {
    return subject.includes(search);
  }
  throw new TypeError("JMESPath contains() expects an array or a string and a string.");
}

/**
 * @internal
 */
function compare(operator: ComparatorToken, left: unknown, right: unknown): unknown {
  if (operator === "eq") {
    return deepEqual(left, right);
  }
  if (operator === "ne") {
    return !deepEqual(left, right);
  }
  if (typeof left !== "number" || typeof right !== "number") {
    return null;
  }
  switch (operator) {
    case "lt":
      return left < right;
    case "lte":
      return left <= right;
    case "gt":
      return left > right;
    case "gte":
      return left >= right;
  }
}

/**
 * @internal
 */
function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) {
    return true;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((element, i) => deepEqual(element, b[i]));
  }
  if (isObject(a) && isObject(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((key) => hasOwn(b, key) && deepEqual(a[key], b[key]));
  }
  return false;
}

/**
 * @internal
 */
function isFalse(value: unknown): boolean {
  return (
    value === "" ||
    value === false ||
    value === null ||
    value === undefined ||
    (Array.isArray(value) && value.length === 0) ||
    (isObject(value) && Object.keys(value).length === 0)
  );
}

/**
 * @internal
 */
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * @internal
 */
function hasOwn(object: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(object, key);
}
