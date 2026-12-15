import type { TypeRegistry } from "@smithy/core/schema";

import type { ModelIndex } from "../ast/ModelIndex";
import type { ClientProtocolCtor, ProtocolCandidate } from "./types";

/**
 * Settings passed to a selected protocol constructor by the base client.
 *
 * @internal
 */
export interface ProtocolSettings {
  defaultNamespace: string;
  errorTypeRegistries?: TypeRegistry[];
  xmlNamespace?: string;
  version?: string;
  serviceTarget?: string;
  awsQueryCompatible?: boolean;
}

/**
 * The outcome of protocol selection: the chosen constructor and the settings
 * the base client uses to instantiate it.
 *
 * @internal
 */
export interface SelectedProtocol {
  candidate: ProtocolCandidate;
  protocolSettings: ProtocolSettings;
}

/**
 * Selects the protocol for a service by matching the service's protocol trait
 * shape IDs against the shape ID of each candidate protocol.
 *
 * @param index - the AST model index.
 * @param protocols - candidate protocols in caller preference order.
 * @param errorTypeRegistries - registries of modeled errors for the protocol.
 *
 * @returns the selected protocol and its settings.
 *
 * @throws when no candidate protocol matches a service protocol trait.
 *
 * @internal
 */
export function selectProtocol(
  index: ModelIndex,
  protocols: ProtocolCandidate[],
  errorTypeRegistries: TypeRegistry[]
): SelectedProtocol {
  if (protocols.length === 0) {
    throw new Error(
      "@smithy/dynamic-client - no candidate protocols were provided; pass at least one protocol constructor."
    );
  }

  const serviceTraitIds = index.getProtocolTraits();
  const byShapeId = new Map<string, ProtocolCandidate>();
  for (const candidate of protocols) {
    byShapeId.set(candidate.shapeId, candidate);
  }

  const { namespace } = splitService(index.getServiceId());
  const service = index.getService();
  const serviceTraits = service?.traits ?? {};

  const xmlNsTrait = serviceTraits["smithy.api#xmlNamespace"] as { uri?: string } | undefined;
  const xmlNamespace = xmlNsTrait?.uri ?? "";
  const version = service?.version ?? "";
  const serviceTarget = parseServiceName(index.getServiceId());

  const protocolSettings: ProtocolSettings = {
    defaultNamespace: namespace,
    errorTypeRegistries,
    xmlNamespace,
    version,
    serviceTarget,
    awsQueryCompatible: !!serviceTraits["aws.protocols#awsQueryCompatible"],
  };

  // Prefer the model's declared protocol order.
  for (const traitId of serviceTraitIds) {
    const candidate = byShapeId.get(traitId);
    if (candidate) {
      return { candidate, protocolSettings };
    }
  }

  throw new Error(
    `@smithy/dynamic-client - none of the candidate protocols [${[...byShapeId.keys()].join(
      ", "
    )}] match the service protocol traits [${serviceTraitIds.join(", ")}].`
  );
}

/**
 * Wraps already-loaded constructors as candidates. Reads each shape ID by
 * instantiating the constructor with inert settings.
 *
 * @internal
 */
export function candidatesFromConstructors(ctors: ClientProtocolCtor[]): ProtocolCandidate[] {
  return ctors.map((ctor) => ({
    shapeId: new ctor({
      defaultNamespace: "",
      errorTypeRegistries: [],
      xmlNamespace: "",
      version: "",
      serviceTarget: "",
    }).getShapeId(),
    load: async () => ctor,
  }));
}

/**
 * Extracts the service name (the part after `#`) from an absolute shape ID.
 *
 * @internal
 */
function parseServiceName(serviceId: string): string {
  const hash = serviceId.indexOf("#");
  return hash >= 0 ? serviceId.slice(hash + 1) : serviceId;
}

/**
 * @internal
 */
function splitService(serviceId: string): { namespace: string } {
  return { namespace: serviceId.slice(0, serviceId.indexOf("#")) };
}
