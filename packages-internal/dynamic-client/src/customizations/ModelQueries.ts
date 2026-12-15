import type { ModelIndex } from "../ast/ModelIndex";
import { parseShapeId } from "../ast/ModelIndex";
import type { AstMember, AstShape, AstTraits } from "../ast/types";
import { defaultEndpointParameters } from "../endpoint/defaultEndpointParameters";

/**
 * An operation as seen by customization predicates.
 *
 * @internal
 */
export interface OperationView {
  id: string;
  name: string;
  traits: AstTraits;
  input?: AstShape;
  output?: AstShape;
}

/**
 * Model questions asked by customization predicates. Each method mirrors a
 * predicate in the Java codegen integrations.
 *
 * @internal
 */
export class ModelQueries {
  public readonly sdkId: string;
  public readonly service: AstShape;
  public readonly serviceTraits: AstTraits;
  public readonly operations: OperationView[];

  public constructor(public readonly index: ModelIndex) {
    this.service = index.getService();
    this.serviceTraits = this.service?.traits ?? {};
    this.sdkId = (this.serviceTraits["aws.api#service"] as { sdkId?: string } | undefined)?.sdkId ?? "";
    this.operations = index.getOperationIds().map((id) => {
      const shape = index.getShape(id) ?? ({ type: "operation" } as AstShape);
      return {
        id,
        name: parseShapeId(id).name,
        traits: shape.traits ?? {},
        input: this.structure(shape.input?.target),
        output: this.structure(shape.output?.target),
      };
    });
  }

  public hasServiceTrait(traitId: string): boolean {
    return traitId in this.serviceTraits;
  }

  public anyOperation(predicate: (operation: OperationView) => boolean): boolean {
    return this.operations.some(predicate);
  }

  /**
   * Mirrors `EventStreamIndex.getInputInfo(operation).isPresent()`.
   */
  public hasEventStreamInput(operation: OperationView): boolean {
    return this.hasEventStreamMember(operation.input);
  }

  /**
   * Mirrors `EventStreamIndex.getOutputInfo(operation).isPresent()`.
   */
  public hasEventStreamOutput(operation: OperationView): boolean {
    return this.hasEventStreamMember(operation.output);
  }

  /**
   * Mirrors `AddSdkStreamMixinDependency.hasStreamingBlobDeser`.
   */
  public hasStreamingBlobOutput(operation: OperationView): boolean {
    return this.members(operation.output).some(([, member]) => {
      const target = this.index.getShape(member.target);
      return target?.type === "blob" && hasTrait(target, "smithy.api#streaming");
    });
  }

  public inputHasMember(operation: OperationView, names: string[]): boolean {
    return this.members(operation.input).some(([name]) => names.includes(name));
  }

  public outputHasMember(operation: OperationView, names: string[]): boolean {
    return this.members(operation.output).some(([name]) => names.includes(name));
  }

  public members(shape: AstShape | undefined): [string, AstMember][] {
    return Object.entries(shape?.members ?? {});
  }

  public target(member: AstMember): AstShape | undefined {
    return this.index.getShape(member.target);
  }

  /**
   * @returns the BDD or rule set endpoint parameters of the service, or those
   *   of the default rule set when the service has neither.
   */
  public endpointParameters(): Record<string, EndpointParameterDefinition> {
    const trait = (this.serviceTraits["smithy.rules#endpointBdd"] ??
      this.serviceTraits["smithy.rules#endpointRuleSet"]) as
      | { parameters?: Record<string, EndpointParameterDefinition> }
      | undefined;
    // CAUTION: a command with no endpoint parameter instructions resolves the
    // whole client config as endpoint parameters.
    return (
      trait?.parameters ?? (defaultEndpointParameters(this.service) as Record<string, EndpointParameterDefinition>)
    );
  }

  private hasEventStreamMember(shape: AstShape | undefined): boolean {
    return this.members(shape).some(([, member]) => {
      const target = this.index.getShape(member.target);
      return target?.type === "union" && hasTrait(target, "smithy.api#streaming");
    });
  }

  private structure(shapeId: string | undefined): AstShape | undefined {
    if (!shapeId || shapeId === "smithy.api#Unit") {
      return undefined;
    }
    return this.index.getShape(shapeId);
  }
}

/**
 * @internal
 */
export interface EndpointParameterDefinition {
  type: string;
  builtIn?: string;
  default?: unknown;
  required?: boolean;
}

/**
 * @internal
 */
export function hasTrait(node: { traits?: AstTraits } | undefined, traitId: string): boolean {
  return !!node?.traits && traitId in node.traits;
}
