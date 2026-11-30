// smithy-typescript generated code
/**
 * The input of GetConfiguration.
 * @public
 */
export interface GetConfigurationRequest {
  /**
   * The name or ID of the AWS AppConfig application.
   * @public
   */
  application: string | undefined;

  /**
   * The name or ID of the AWS AppConfig environment the configuration is deployed to.
   * @public
   */
  environment: string | undefined;

  /**
   * The name or ID of the AWS AppConfig configuration profile.
   * @public
   */
  configuration: string | undefined;
}

/**
 * The output of GetConfiguration.
 * @public
 */
export interface GetConfigurationResponse {
  /**
   * The deployed configuration's content. For a feature flag profile, the flags rendered as JSON
   * without request context.
   * @public
   */
  content: Uint8Array | undefined;

  /**
   * The content type of the deployed configuration, such as application/json.
   * @public
   */
  contentType: string | undefined;

  /**
   * A value that changes whenever the served content changes. Compare it with an earlier value to
   * detect a change.
   * @public
   */
  revision: string | undefined;

  /**
   * The label of the deployed configuration version, present only when the version has a label.
   * @public
   */
  versionLabel?: string | undefined;
}

/**
 * The value is not one of the allowed values.
 * @public
 */
export interface EnumConstraint {
  /**
   * The values allowed.
   * @public
   */
  allowed: string[] | undefined;
}

/**
 * The value's length is outside the allowed range.
 * @public
 */
export interface LengthConstraint {
  /**
   * The shortest length allowed.
   * @public
   */
  min?: number | undefined;

  /**
   * The longest length allowed.
   * @public
   */
  max?: number | undefined;

  /**
   * The value's length.
   * @public
   */
  tested: number | undefined;
}

/**
 * The value doesn't match the required pattern.
 * @public
 */
export interface PatternConstraint {
  /**
   * The pattern the value must match.
   * @public
   */
  pattern: string | undefined;
}

/**
 * The value is outside the allowed range.
 * @public
 */
export interface RangeConstraint {
  /**
   * The smallest value allowed.
   * @public
   */
  min?: number | undefined;

  /**
   * The largest value allowed.
   * @public
   */
  max?: number | undefined;
}

/**
 * The value is not of the member's type.
 * @public
 */
export interface TypeConstraint {
  /**
   * The Smithy type the value must have, such as integer or timestamp.
   * @public
   */
  expected: string | undefined;
}

/**
 * The constraint a value failed, named for the Smithy trait or rule that declares it, with what it allows.
 * @public
 */
export type Constraint =
  | Constraint.EnumMember
  | Constraint.LengthMember
  | Constraint.PatternMember
  | Constraint.RangeMember
  | Constraint.RequiredMember
  | Constraint.TypeMember
  | Constraint.UnionMember
  | Constraint.$UnknownMember;

/**
 * @public
 */
export namespace Constraint {
  /**
   * The member is @required and missing. Always true when set.
   * @public
   */
  export interface RequiredMember {
    required: boolean;
    type?: never;
    length?: never;
    range?: never;
    pattern?: never;
    enum?: never;
    union?: never;
    $unknown?: never;
  }

  /**
   * The value is not the member's type.
   * @public
   */
  export interface TypeMember {
    required?: never;
    type: TypeConstraint;
    length?: never;
    range?: never;
    pattern?: never;
    enum?: never;
    union?: never;
    $unknown?: never;
  }

  /**
   * The value's length is outside @length.
   * @public
   */
  export interface LengthMember {
    required?: never;
    type?: never;
    length: LengthConstraint;
    range?: never;
    pattern?: never;
    enum?: never;
    union?: never;
    $unknown?: never;
  }

  /**
   * The value is outside @range.
   * @public
   */
  export interface RangeMember {
    required?: never;
    type?: never;
    length?: never;
    range: RangeConstraint;
    pattern?: never;
    enum?: never;
    union?: never;
    $unknown?: never;
  }

  /**
   * The value doesn't match @pattern.
   * @public
   */
  export interface PatternMember {
    required?: never;
    type?: never;
    length?: never;
    range?: never;
    pattern: PatternConstraint;
    enum?: never;
    union?: never;
    $unknown?: never;
  }

  /**
   * The value is not one of the enum's values.
   * @public
   */
  export interface EnumMember {
    required?: never;
    type?: never;
    length?: never;
    range?: never;
    pattern?: never;
    enum: EnumConstraint;
    union?: never;
    $unknown?: never;
  }

  /**
   * The union sets no member or more than one. Always true when set.
   * @public
   */
  export interface UnionMember {
    required?: never;
    type?: never;
    length?: never;
    range?: never;
    pattern?: never;
    enum?: never;
    union: boolean;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    required?: never;
    type?: never;
    length?: never;
    range?: never;
    pattern?: never;
    enum?: never;
    union?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    required: (value: boolean) => T;
    type: (value: TypeConstraint) => T;
    length: (value: LengthConstraint) => T;
    range: (value: RangeConstraint) => T;
    pattern: (value: PatternConstraint) => T;
    enum: (value: EnumConstraint) => T;
    union: (value: boolean) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A member whose value failed one of its constraints.
 * @public
 */
export interface FieldConstraint {
  /**
   * The member's path from the input: a.b for a nested member, a[0] for a list element, a[key] for a map
   * value.
   * @public
   */
  field: string | undefined;

  /**
   * The value as sent. It is omitted for a missing member, a length or union failure, and a @sensitive
   * member.
   * @public
   */
  value?: string | undefined;

  /**
   * The constraint the value failed.
   * @public
   */
  constraint: Constraint | undefined;
}

/**
 * A request the Extension refused for a reason of its own, named by problem.
 * @public
 */
export interface SemanticError {
  /**
   * An UPPER_SNAKE code for what was wrong.
   * @public
   */
  problem: string | undefined;

  /**
   * The member or item the problem concerns.
   * @public
   */
  item?: string | undefined;

  /**
   * The value the problem concerns.
   * @public
   */
  value?: string | undefined;
}

/**
 * One validation failure: either a constraint a member failed, or a semantic error.
 * @public
 */
export type ValidationError =
  | ValidationError.FieldConstraintMember
  | ValidationError.SemanticErrorMember
  | ValidationError.$UnknownMember;

/**
 * @public
 */
export namespace ValidationError {
  /**
   * A member's value failed a constraint the model declares.
   * @public
   */
  export interface FieldConstraintMember {
    fieldConstraint: FieldConstraint;
    semanticError?: never;
    $unknown?: never;
  }

  /**
   * A request the Extension refused for a reason of its own.
   * @public
   */
  export interface SemanticErrorMember {
    fieldConstraint?: never;
    semanticError: SemanticError;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fieldConstraint?: never;
    semanticError?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fieldConstraint: (value: FieldConstraint) => T;
    semanticError: (value: SemanticError) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The input of GetFlag.
 * @public
 */
export interface GetFlagRequest {
  /**
   * The name or ID of the AWS AppConfig application.
   * @public
   */
  application: string | undefined;

  /**
   * The name or ID of the AWS AppConfig environment the configuration is deployed to.
   * @public
   */
  environment: string | undefined;

  /**
   * The name or ID of the feature flag configuration profile.
   * @public
   */
  configuration: string | undefined;

  /**
   * The key of the flag to return.
   * @public
   */
  flag: string | undefined;

  /**
   * The request context that the flag's variant rules are evaluated against.
   * @public
   */
  context?: Record<string, string> | undefined;
}

/**
 * A flag attribute value. Exactly one member is set, according to the attribute's type.
 * @public
 */
export type FlagAttributeValue =
  | FlagAttributeValue.BooleanMember
  | FlagAttributeValue.NumberMember
  | FlagAttributeValue.NumberListMember
  | FlagAttributeValue.StringMember
  | FlagAttributeValue.StringListMember
  | FlagAttributeValue.$UnknownMember;

/**
 * @public
 */
export namespace FlagAttributeValue {
  /**
   * A string attribute value.
   * @public
   */
  export interface StringMember {
    string: string;
    number?: never;
    boolean?: never;
    stringList?: never;
    numberList?: never;
    $unknown?: never;
  }

  /**
   * A number attribute value.
   * @public
   */
  export interface NumberMember {
    string?: never;
    number: number;
    boolean?: never;
    stringList?: never;
    numberList?: never;
    $unknown?: never;
  }

  /**
   * A boolean attribute value.
   * @public
   */
  export interface BooleanMember {
    string?: never;
    number?: never;
    boolean: boolean;
    stringList?: never;
    numberList?: never;
    $unknown?: never;
  }

  /**
   * A list of strings attribute value.
   * @public
   */
  export interface StringListMember {
    string?: never;
    number?: never;
    boolean?: never;
    stringList: string[];
    numberList?: never;
    $unknown?: never;
  }

  /**
   * A list of numbers attribute value.
   * @public
   */
  export interface NumberListMember {
    string?: never;
    number?: never;
    boolean?: never;
    stringList?: never;
    numberList: number[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    string?: never;
    number?: never;
    boolean?: never;
    stringList?: never;
    numberList?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    string: (value: string) => T;
    number: (value: number) => T;
    boolean: (value: boolean) => T;
    stringList: (value: string[]) => T;
    numberList: (value: number[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The output of GetFlag.
 * @public
 */
export interface GetFlagResponse {
  /**
   * Whether the flag is enabled.
   * @public
   */
  enabled: boolean | undefined;

  /**
   * The name of the variant the request context matched, absent when the flag has no variants.
   * @public
   */
  variant?: string | undefined;

  /**
   * The flag's attribute values, by attribute key, absent when the flag has none.
   * @public
   */
  attributes?: Record<string, FlagAttributeValue> | undefined;
}
