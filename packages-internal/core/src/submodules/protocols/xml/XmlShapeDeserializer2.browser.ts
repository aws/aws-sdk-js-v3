import { getValueFromTextNode } from "@smithy/core/client";
import { FromStringShapeDeserializer } from "@smithy/core/protocols";
import { NormalizedSchema } from "@smithy/core/schema";
import { hasOwn, toUtf8, writeKey } from "@smithy/core/serde";
import type { Schema, SerdeFunctions, ShapeDeserializer } from "@smithy/types";

import type { XmlSettings } from "./XmlCodec";
import { XmlTreeReader } from "./XmlTreeReader";

/**
 * Deserializes XML into the output object in one pass, using the schema.
 *
 * @public
 */
export class XmlShapeDeserializer2 extends XmlTreeReader implements ShapeDeserializer<Uint8Array | string> {
  private readonly fromString: FromStringShapeDeserializer;

  public constructor(settings: XmlSettings) {
    super(settings);
    this.fromString = new FromStringShapeDeserializer(settings);
  }

  public override setSerdeContext(serdeContext: SerdeFunctions): void {
    super.setSerdeContext(serdeContext);
    this.fromString.setSerdeContext(serdeContext);
  }

  /**
   * @param key - used by AwsQuery to step one additional depth into the object before reading it.
   */
  public read(schema: Schema, data: Uint8Array | string, key?: string): any {
    const ns = NormalizedSchema.of(schema);
    if (ns.isStructSchema() && ns.isMemberSchema()) {
      let first: [string, NormalizedSchema] | undefined;
      let eventPayload = false;
      for (const entry of ns.structIterator()) {
        first ??= entry;
        eventPayload ||= !!entry[1].getMemberTraits().eventPayload;
      }
      if (eventPayload) {
        const [name, member] = first!;
        return { [name]: member.isBlobSchema() ? data : this.read(member, data) };
      }
    }
    const text = typeof data === "string" ? data : (this.serdeContext?.utf8Encoder ?? toUtf8)(data);
    if (!text.length) {
      return this.readSchema(ns, key ? undefined : {});
    }
    const reader = new Reader(text, this, this.fromString);
    try {
      reader.prolog();
      const plan = compile(ns);
      if (key) {
        const keyPlan = Object.assign(plan, { name: key });
        return reader.root({ k: Kind.STRUCT, ns, s: { e: [[key, keyPlan]] } })[key];
      }
      if (plan.k === Kind.STRUCT && !structPlan(plan).text) {
        return reader.root(plan);
      }
      const [tag, value] = reader.tree();
      if (value && typeof value === "object" && value["#text"]) {
        value[tag] = value["#text"];
        delete value["#text"];
      }
      return this.readSchema(ns, getValueFromTextNode(value));
    } catch (e: any) {
      if (e && typeof e === "object" && !hasOwn(e, "$responseBodyText")) {
        Object.defineProperty(e, "$responseBodyText", { value: text });
      }
      throw e;
    }
  }
}

/**
 * Parses XML into the generic tree {[rootName]: value}, like parseXML in the xml-builder package.
 *
 * @internal
 */
export function parseXmlTree(xml: Uint8Array | string): any {
  const reader = new Reader(typeof xml === "string" ? xml : toUtf8(xml));
  reader.prolog();
  const [tag, value] = reader.tree();
  return { [tag]: value };
}

const E = "@aws-sdk XML parse error: ";
const LT = 60;
const GT = 62;
const SLASH = 47;
const QUESTION = 63;
const EQUALS = 61;

const enum Kind {
  STRING,
  VALUE,
  STRUCT,
  LIST,
  OTHER,
}

interface Plan {
  /**
   * Selects the read path, so the reader does not inspect the schema for each element.
   */
  k: Kind;
  /**
   * Passed to the scalar converter and the generic path, which take a schema.
   */
  ns: NormalizedSchema;
  /**
   * The key under which the value is stored in the parent's output object.
   */
  name?: string;
  /**
   * Marks `__proto__`, so the write defines an own property instead of assigning through the prototype.
   */
  own?: boolean;
  /**
   * Makes the struct reader collect repeated sibling elements into one array instead of expecting a wrapper element.
   */
  flat?: boolean;
  /**
   * Lets the list reader read items without resolving the item schema again.
   */
  item?: Plan;
  /**
   * Lets the list reader find item elements with the same matcher as struct members.
   */
  items?: [string, Plan][];
  /**
   * Keeps the struct plan on the plan, so later reads skip the lookup by schema.
   */
  s?: StructPlan;
}

interface StructPlan {
  /**
   * The names that the matcher looks for in child elements, kept in schema order so the next-member guess works.
   */
  e: [string, Plan][];
  /**
   * Searched while the attributes of the opening tag are read, because they arrive before the children.
   */
  a?: Map<string, Plan>;
  /**
   * Sends the root through the generic path, so its text can be assigned to the member named after the root.
   */
  text?: boolean;
}

const structPlans = new WeakMap<object, StructPlan>();

const compile = (ns: NormalizedSchema): Plan => {
  if (ns.isListSchema()) {
    const item = ns.getValueSchema();
    const itemPlan = compile(item);
    return { k: Kind.LIST, ns, item: itemPlan, items: [[item.getMergedTraits().xmlName ?? "member", itemPlan]] };
  }
  if (ns.isStructSchema() && !ns.isUnionSchema()) {
    return { k: Kind.STRUCT, ns };
  }
  if (ns.isStringSchema() && !ns.getMergedTraits().mediaType) {
    return { k: Kind.STRING, ns };
  }
  if (ns.isMapSchema() || ns.isUnionSchema() || ns.isDocumentSchema() || ns.isUnitSchema()) {
    return { k: Kind.OTHER, ns };
  }
  return { k: Kind.VALUE, ns };
};

const structPlan = (plan: Plan): StructPlan => {
  if (plan.s) {
    return plan.s;
  }
  const key = plan.ns.getSchema() as object;
  let sp = structPlans.get(key);
  if (!sp) {
    const e: [string, Plan][] = [];
    const a = new Map<string, Plan>();
    const rootName = plan.ns.getMergedTraits().xmlName ?? plan.ns.getName();
    let text = false;
    for (const [name, member] of plan.ns.structIterator()) {
      const traits = member.getMergedTraits();
      const xmlName = !traits.httpPayload
        ? (member.getMemberTraits().xmlName ?? name)
        : (traits.xmlName ?? member.getName()!);
      const memberPlan = Object.assign(compile(member), {
        name,
        own: name === "__proto__",
        flat: !!traits.xmlFlattened,
      });
      if (traits.xmlAttribute) {
        a.set(xmlName, memberPlan);
      } else {
        e.push([xmlName, memberPlan]);
      }
      // S3 GetBucketLocation: the root element's text is the value of the member named after the root.
      text ||= !traits.xmlAttribute && xmlName === rootName;
    }
    sp = { e, a: a.size ? a : undefined, text };
    structPlans.set(key, sp);
  }
  return (plan.s = sp);
};

/**
 * An instance reads one document.
 */
class Reader {
  private readonly x: string;
  private readonly z: number;
  private i = 0;

  public constructor(
    text: string,
    private readonly d?: XmlTreeReader,
    private readonly f?: FromStringShapeDeserializer
  ) {
    this.x = text.includes("\r") ? text.replace(/\r\n?/g, "\n") : text;
    this.z = this.x.length;
    if (this.x.charCodeAt(0) === 0xfeff) {
      this.i = 1;
    }
  }

  public prolog(): void {
    const { x } = this;
    for (;;) {
      this.ws();
      if (this.i >= this.z) {
        throw new Error(`${E}no root element.`);
      }
      if (x.charCodeAt(this.i) !== LT) {
        throw new Error(`${E}unexpected content.`);
      }
      if (x.startsWith("<?", this.i)) {
        this.to("?>");
      } else if (x.startsWith("<!--", this.i)) {
        this.to("-->");
      } else if (x.slice(this.i, this.i + 9).toUpperCase() === "<!DOCTYPE") {
        this.doctype();
      } else {
        return;
      }
    }
  }

  public root(plan: Plan): any {
    const start = this.i++;
    return this.element(plan, this.name(), start);
  }

  /**
   * Reads an element as xml-builder's parseXML does, starting at its "<".
   */
  public tree(): [string, any] {
    const { x } = this;
    ++this.i;
    const tag = this.name();
    const attrs = this.attrs();
    if (this.open()) {
      return [tag, attrs ?? ""];
    }
    const texts: string[] = [];
    const children: [string, any][] = [];
    for (;;) {
      const j = x.indexOf("<", this.i);
      if (j < 0) {
        throw new Error(`${E}missing closing tag </${show(tag)}>.`);
      }
      if (j > this.i) {
        texts.push(decode(x.slice(this.i, j)));
      }
      this.i = j;
      if (x.charCodeAt(j + 1) === SLASH) {
        this.close(tag);
        break;
      }
      if (x.startsWith("<!--", j)) {
        this.to("-->");
      } else if (x.startsWith("<![CDATA[", j)) {
        this.i += 9;
        texts.push(this.to("]]>"));
      } else if (x.charCodeAt(j + 1) === QUESTION) {
        this.to("?>");
      } else {
        children.push(this.tree());
      }
    }
    if (!attrs && !children.length) {
      const text = texts.join("");
      return [tag, blank(text) ? "" : text];
    }
    const out: any = {};
    for (const text of texts) {
      if (!blank(text)) {
        out["#text"] = hasOwn(out, "#text") ? out["#text"] + text : text;
      }
    }
    for (const [name, value] of children) {
      if (!hasOwn(out, name)) {
        if (name === "__proto__") {
          writeKey(out);
        }
        out[name] = value;
      } else if (Array.isArray(out[name])) {
        out[name].push(value);
      } else {
        out[name] = [out[name], value];
      }
    }
    for (const name in attrs) {
      if (name === "__proto__" && !hasOwn(out, name)) {
        writeKey(out);
      }
      out[name] = attrs[name];
    }
    return [tag, out];
  }

  private element(plan: Plan, tag: string, start: number): any {
    if (plan.k === Kind.OTHER) {
      return this.generic(plan, start);
    }
    const attrs = this.attrs();
    const closed = this.open();
    if (plan.k === Kind.STRUCT) {
      const sp = structPlan(plan);
      const out: any = {};
      if (attrs && sp.a) {
        for (const name in attrs) {
          const member = sp.a.get(name);
          if (member) {
            set(out, member, this.scalar(member, attrs[name]));
          }
        }
      }
      return closed ? out : this.members(sp, out, tag);
    }
    if (plan.k === Kind.LIST) {
      const out: any[] = [];
      for (let j = closed ? -1 : this.next(tag); j >= 0; j = this.next(tag)) {
        this.i = j + 1;
        if (this.match(plan.items!, 0) === 0) {
          out.push(this.element(plan.item!, plan.items![0][0], j));
        } else {
          this.i = j;
          this.skip();
        }
      }
      return out;
    }
    if (attrs) {
      return this.generic(plan, start);
    }
    if (closed) {
      return this.scalar(plan, "");
    }
    const { x } = this;
    const j = x.indexOf("<", this.i);
    if (j < 0 || x.charCodeAt(j + 1) !== SLASH) {
      return this.generic(plan, start);
    }
    const text = decode(x.slice(this.i, j));
    this.i = j;
    this.close(tag);
    return this.scalar(plan, blank(text) ? "" : text);
  }

  private members(sp: StructPlan, out: any, tag: string): any {
    let others: Map<Plan, any[]> | undefined;
    let expect = 0;
    for (let j = this.next(tag); j >= 0; j = this.next(tag)) {
      this.i = j + 1;
      const k = this.match(sp.e, expect);
      if (k < 0) {
        this.i = j;
        this.skip();
        continue;
      }
      const [name, member] = sp.e[k];
      // Flattened members repeat, other members usually come in schema order.
      expect = member.flat ? k : k + 1;
      if (member.k === Kind.OTHER) {
        // The tree reader takes repeated elements as an array, so these are read once the struct is complete.
        this.i = j;
        const value = untext(this.tree()[1]);
        const values = (others ??= new Map()).get(member);
        if (values) {
          values.push(value);
        } else {
          set(out, member, undefined);
          others.set(member, [value]);
        }
      } else if (member.flat && member.k === Kind.LIST) {
        let list = out[member.name!];
        if (!Array.isArray(list)) {
          list = [];
          set(out, member, list);
        }
        list.push(this.element(member.item!, name, j));
      } else {
        set(out, member, this.element(member, name, j));
      }
    }
    if (others) {
      for (const [member, values] of others) {
        out[member.name!] = this.d!.readSchema(member.ns, values.length === 1 ? values[0] : values);
      }
    }
    return out;
  }

  /**
   * @returns the index of the member whose name is at the cursor, trying the one at `from` first.
   */
  private match(members: [string, Plan][], from: number): number {
    const { x } = this;
    const start = this.i;
    for (let t = 0; t < members.length; ++t) {
      const k = (from + t) % members.length;
      const name = members[k][0];
      if (x.startsWith(name, start)) {
        const c = x.charCodeAt(start + name.length);
        if (c === GT || c === SLASH || c <= 32) {
          this.i = start + name.length;
          return k;
        }
      }
    }
    return -1;
  }

  private generic(plan: Plan, start: number): any {
    this.i = start;
    return this.d!.readSchema(plan.ns, untext(this.tree()[1]));
  }

  private scalar(plan: Plan, text: string): any {
    if (plan.k === Kind.STRING) {
      return text;
    }
    return plan.k === Kind.OTHER || plan.k === Kind.STRUCT || plan.k === Kind.LIST
      ? this.d!.readSchema(plan.ns, text)
      : this.f!.read(plan.ns, text);
  }

  /**
   * @returns the position of the next child element, or -1 after reading the closing tag.
   */
  private next(tag: string): number {
    const { x } = this;
    for (;;) {
      const j = x.indexOf("<", this.i);
      if (j < 0) {
        throw new Error(`${E}missing closing tag </${show(tag)}>.`);
      }
      this.i = j;
      const c = x.charCodeAt(j + 1);
      if (c === SLASH) {
        this.close(tag);
        return -1;
      }
      if (x.startsWith("<!--", j)) {
        this.to("-->");
      } else if (x.startsWith("<![CDATA[", j)) {
        this.i += 9;
        this.to("]]>");
      } else if (c === QUESTION) {
        this.to("?>");
      } else {
        return j;
      }
    }
  }

  /**
   * Skips an element without recursion, starting at its "<".
   */
  private skip(): void {
    const open: string[] = [];
    let j = this.i;
    for (;;) {
      this.i = j + 1;
      const name = this.name();
      this.attrs();
      if (!this.open()) {
        open.push(name);
      }
      do {
        if (!open.length) {
          return;
        }
        j = this.next(open[open.length - 1]);
      } while (j < 0 && open.pop() !== undefined);
    }
  }

  private name(): string {
    const { x, z } = this;
    const start = this.i;
    let i = start;
    for (; i < z; ++i) {
      const c = x.charCodeAt(i);
      if (c === GT || c === SLASH || c <= 32) {
        break;
      }
    }
    this.i = i;
    return x.slice(start, i);
  }

  private attrs(): Record<string, string> | undefined {
    const { x, z } = this;
    let attrs: Record<string, string> | undefined;
    for (;;) {
      this.ws();
      const c = x.charCodeAt(this.i);
      if (this.i >= z || c === GT || c === SLASH) {
        return attrs;
      }
      const start = this.i;
      while (this.i < z && !"= \t\n>/?".includes(x[this.i])) {
        ++this.i;
      }
      const name = x.slice(start, this.i);
      this.ws();
      if (x.charCodeAt(this.i) !== EQUALS) {
        return attrs;
      }
      ++this.i;
      this.ws();
      let end = x.indexOf(x[this.i], this.i + 1);
      if (end < 0) {
        end = z;
      }
      const value = decode(x.slice(this.i + 1, end));
      this.i = end + 1;
      attrs ??= {};
      if (name === "__proto__") {
        writeKey(attrs);
      }
      attrs[name] = value;
    }
  }

  /**
   * @returns whether the opening tag closed itself.
   */
  private open(): boolean {
    const { x } = this;
    if (this.i >= this.z) {
      throw new Error(`${E}unexpected end of input.`);
    }
    if (x.charCodeAt(this.i) === SLASH) {
      if (x.charCodeAt(++this.i) !== GT) {
        throw new Error(`${E}expected > at the end of self-closing tag.`);
      }
      ++this.i;
      return true;
    }
    if (x.charCodeAt(this.i) !== GT) {
      throw new Error(`${E}expected > at the end of opening tag.`);
    }
    ++this.i;
    return false;
  }

  private close(tag: string): void {
    const { x } = this;
    const gt = x.indexOf(">", this.i + 2);
    if (gt < 0) {
      throw new Error(`${E}expected ">" not found.`);
    }
    const name = x.slice(this.i + 2, gt).trim();
    if (name !== tag) {
      throw new Error(`${E}mismatched tags <${show(tag)}> and </${show(name)}>.`);
    }
    this.i = gt + 1;
  }

  private to(stop: string): string {
    const end = this.x.indexOf(stop, this.i);
    if (end < 0) {
      throw new Error(`${E}expected "${stop}" not found.`);
    }
    const text = this.x.slice(this.i, end);
    this.i = end + stop.length;
    return text;
  }

  private doctype(): void {
    const { x, z } = this;
    let depth = 0;
    for (this.i += 9; this.i < z; ++this.i) {
      const c = x[this.i];
      if (c === "[") {
        ++depth;
      } else if (c === "]") {
        --depth;
      } else if (c === ">" && depth === 0) {
        ++this.i;
        return;
      }
    }
    throw new Error(`${E}unclosed DOCTYPE.`);
  }

  private ws(): void {
    const { x, z } = this;
    while (this.i < z) {
      const c = x.charCodeAt(this.i);
      if (c !== 32 && c !== 10 && c !== 9 && c !== 13) {
        return;
      }
      ++this.i;
    }
  }
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

const decode = (text: string): string =>
  !text.includes("&")
    ? text
    : text.replace(/&(?:#x([0-9a-fA-F]{1,6})|#(\d{1,7})|([a-zA-Z][a-zA-Z0-9]{0,30}));/g, (_, hex, dec, named) =>
        hex ? String.fromCharCode(parseInt(hex, 16)) : dec ? String.fromCharCode(+dec) : (ENTITIES[named] ?? "")
      );

const blank = (text: string): boolean => text.includes("\n") && !text.trim();

const show = (name: string): string => (name.length > 64 ? `${name.slice(0, 64)}...` : name);

const untext = (value: any): any =>
  value && typeof value === "object"
    ? value["#text"] !== undefined
      ? value["#text"]
      : getValueFromTextNode(value)
    : value;

const set = (out: any, member: Plan, value: any): void => {
  if (member.own && !hasOwn(out, member.name!)) {
    writeKey(out);
  }
  out[member.name!] = value;
};
