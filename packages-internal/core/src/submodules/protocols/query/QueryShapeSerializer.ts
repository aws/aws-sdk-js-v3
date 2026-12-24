import { determineTimestampFormat, extendedEncodeURIComponent } from "@smithy/core/protocols";
import { NormalizedSchema } from "@smithy/core/schema";
import { dateToUtcString } from "@smithy/core/serde";
import { generateIdempotencyToken, NumericValue, toBase64 } from "@smithy/core/serde";
import type {
  BlobSchema,
  DocumentSchema,
  ListSchemaModifier,
  MapSchemaModifier,
  Schema,
  ShapeSerializer,
  TimestampDateTimeSchema,
  TimestampDefaultSchema,
  TimestampEpochSecondsSchema,
  TimestampHttpDateSchema,
} from "@smithy/types";

import { SerdeContextConfig } from "../ConfigurableSerdeContext";
import type { QuerySerializerSettings } from "./QuerySerializerSettings";

/**
 * @public
 */
export class QueryShapeSerializer extends SerdeContextConfig implements ShapeSerializer<string | Uint8Array> {
  private buffer: string | undefined;

  public constructor(public readonly settings: QuerySerializerSettings) {
    super();
  }

  public write(schema: Schema, value: unknown, prefix = ""): void {
    if (this.buffer === undefined) {
      this.buffer = "";
    }
    try {
      this._write(schema, value, prefix);
    } catch (e) {
      delete this.buffer;
      throw e;
    }
  }

  public flush(): string | Uint8Array {
    if (this.buffer === undefined) {
      throw new Error("@aws-sdk/core/protocols - QuerySerializer cannot flush with nothing written to buffer.");
    }
    const str = this.buffer;
    delete this.buffer;
    return str;
  }

  protected getKey(memberName: string, xmlName?: string, ec2QueryName?: unknown, keySource?: string): string {
    const { ec2, capitalizeKeys } = this.settings;

    if (ec2 && ec2QueryName) {
      return ec2QueryName as string;
    }

    const key = xmlName ?? memberName;

    // `keySource` is a technicality at this time.
    // EC2 model has flattened lists and no maps, leaving
    // no opportunity to miscapitalize a non-struct key.
    if (capitalizeKeys && keySource === "struct") {
      return key[0].toUpperCase() + key.slice(1);
    }
    return key;
  }

  protected writeKey(key: string) {
    if (key.endsWith(".")) {
      key = key.slice(0, key.length - 1);
    }
    this.buffer += `&${extendedEncodeURIComponent(key)}=`;
  }

  protected writeValue(value: string) {
    this.buffer += extendedEncodeURIComponent(value);
  }

  private _write(schema: Schema, value: unknown, prefix = ""): void {
    const ns = NormalizedSchema.of(schema);
    if (prefix && !prefix.endsWith(".")) {
      prefix += ".";
    }

    if (ns.isBlobSchema()) {
      if (typeof value === "string" || value instanceof Uint8Array) {
        this.writeKey(prefix);
        this.writeValue((this.serdeContext?.base64Encoder ?? toBase64)(value as Uint8Array));
      }
    } else if (ns.isBooleanSchema() || ns.isNumericSchema() || ns.isStringSchema()) {
      if (value != null) {
        this.writeKey(prefix);
        this.writeValue(String(value));
      } else if (ns.isIdempotencyToken()) {
        this.writeKey(prefix);
        this.writeValue(generateIdempotencyToken());
      }
    } else if (ns.isBigIntegerSchema()) {
      if (value != null) {
        this.writeKey(prefix);
        this.writeValue(String(value));
      }
    } else if (ns.isBigDecimalSchema()) {
      if (value != null) {
        this.writeKey(prefix);
        this.writeValue(value instanceof NumericValue ? value.string : String(value));
      }
    } else if (ns.isTimestampSchema()) {
      if (value instanceof Date) {
        this.writeKey(prefix);
        const format = determineTimestampFormat(ns, this.settings);
        switch (format) {
          case 5 satisfies TimestampDateTimeSchema:
            this.writeValue(value.toISOString().replace(".000Z", "Z"));
            break;
          case 6 satisfies TimestampHttpDateSchema:
            this.writeValue(dateToUtcString(value));
            break;
          case 7 satisfies TimestampEpochSecondsSchema:
            this.writeValue(String(value.getTime() / 1000));
            break;
        }
      }
    } else if (ns.isDocumentSchema()) {
      if (Array.isArray(value)) {
        this._write((64 satisfies ListSchemaModifier) | (15 satisfies DocumentSchema), value, prefix);
      } else if (value instanceof Date) {
        this._write(4 satisfies TimestampDefaultSchema, value, prefix);
      } else if (value instanceof Uint8Array) {
        this._write(21 satisfies BlobSchema, value, prefix);
      } else if (value && typeof value === "object") {
        this._write((128 satisfies MapSchemaModifier) | (15 satisfies DocumentSchema), value, prefix);
      } else {
        this.writeKey(prefix);
        this.writeValue(String(value));
      }
    } else if (ns.isListSchema()) {
      if (Array.isArray(value)) {
        if (value.length === 0) {
          if (this.settings.serializeEmptyLists) {
            this.writeKey(prefix);
            this.writeValue("");
          }
        } else {
          const member = ns.getValueSchema();
          const flat = this.settings.flattenLists || ns.getMergedTraits().xmlFlattened;
          let i = 1;
          for (const item of value) {
            if (item == null) {
              continue;
            }
            const traits = member.getMergedTraits();
            const suffix = this.getKey("member", traits.xmlName, traits.ec2QueryName);
            const key = flat ? `${prefix}${i}` : `${prefix}${suffix}.${i}`;
            this._write(member, item, key);
            ++i;
          }
        }
      }
    } else if (ns.isMapSchema()) {
      if (value && typeof value === "object") {
        const keySchema = ns.getKeySchema();
        const memberSchema = ns.getValueSchema();
        const flat = ns.getMergedTraits().xmlFlattened;
        let i = 1;
        for (const k in value) {
          const v = (value as Record<string, unknown>)[k];
          if (v == null) {
            continue;
          }
          const keyTraits = keySchema.getMergedTraits();
          const keySuffix = this.getKey("key", keyTraits.xmlName, keyTraits.ec2QueryName);
          const key = flat ? `${prefix}${i}.${keySuffix}` : `${prefix}entry.${i}.${keySuffix}`;

          const valTraits = memberSchema.getMergedTraits();
          const valueSuffix = this.getKey("value", valTraits.xmlName, valTraits.ec2QueryName);
          const valueKey = flat ? `${prefix}${i}.${valueSuffix}` : `${prefix}entry.${i}.${valueSuffix}`;

          this._write(keySchema, k, key);
          this._write(memberSchema, v, valueKey);
          ++i;
        }
      }
    } else if (ns.isStructSchema()) {
      if (value && typeof value === "object") {
        let didWriteMember = false;
        for (const [memberName, member] of ns.structIterator()) {
          if ((value as any)[memberName] == null && !member.isIdempotencyToken()) {
            continue;
          }
          const traits = member.getMergedTraits();
          const suffix = this.getKey(memberName, traits.xmlName, traits.ec2QueryName, "struct");
          const key = `${prefix}${suffix}`;
          this._write(member, (value as any)[memberName], key);
          didWriteMember = true;
        }
        if (!didWriteMember && ns.isUnionSchema()) {
          const { $unknown } = value as any;
          if (Array.isArray($unknown)) {
            const [k, v] = $unknown;
            const key = `${prefix}${k}`;
            this._write(15 satisfies DocumentSchema, v, key);
          }
        }
      }
    } else if (ns.isUnitSchema()) {
    } else {
      throw new Error(`@aws-sdk/core/protocols - QuerySerializer unrecognized schema type ${ns.getName(true)}`);
    }
  }
}
