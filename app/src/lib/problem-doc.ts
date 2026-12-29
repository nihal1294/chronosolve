import {
  CORE_SCHEMA,
  dump as yamlDump,
  loadAll,
  mergeTag,
  timestampTag,
  binaryTag,
  omapTag,
  pairsTag,
  setTag,
} from "js-yaml";

// Preserve the tags supported by existing workspaces alongside YAML 1.2 scalar rules.
const problemSchema = CORE_SCHEMA.withTags(mergeTag, timestampTag, binaryTag, omapTag, pairsTag, setTag);

/** The problem document is the raw YAML mapping (snake_case keys), kept
    intact so fields the editors don't know about survive every update. */
export type ProblemDoc = Record<string, unknown>;

export type EntitySection = "subjects" | "teachers" | "student_groups" | "rooms";

export type Entity = { id: string } & Record<string, unknown>;

/** Parse YAML text into a problem doc. Empty text becomes an empty doc;
    a non-mapping document (list/scalar) is rejected. */
export function parseDoc(yamlText: string): ProblemDoc {
  const documents = loadAll(yamlText, { schema: problemSchema });
  if (documents.length > 1) throw new Error("Expected a single YAML document");
  const [value] = documents;
  if (value === null || value === undefined) return {};
  if (typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Problem definition must be a YAML mapping");
  }
  return value as ProblemDoc;
}

/** Serialize a doc back to YAML (stable insertion order, no refs/anchors). */
export function serializeDoc(doc: ProblemDoc): string {
  return yamlDump(doc, { noRefs: true, lineWidth: 100 });
}

function sectionList(doc: ProblemDoc, section: EntitySection): Entity[] {
  const value = doc[section];
  return Array.isArray(value) ? (value as Entity[]) : [];
}

/** List a section's entities ([] when the section is missing or malformed). */
export function listEntities(doc: ProblemDoc, section: EntitySection): Entity[] {
  return sectionList(doc, section);
}

/** Add an entity, or replace the one sharing its id (position preserved). */
export function upsertEntity(doc: ProblemDoc, section: EntitySection, entity: Entity): ProblemDoc {
  const list = sectionList(doc, section);
  const index = list.findIndex((item) => item?.id === entity.id);
  const next = index === -1 ? [...list, entity] : list.map((item, i) => (i === index ? entity : item));
  return { ...doc, [section]: next };
}

/** Remove the entity with the given id; a missing section is a no-op. */
export function removeEntity(doc: ProblemDoc, section: EntitySection, id: string): ProblemDoc {
  if (!Array.isArray(doc[section])) return { ...doc };
  return { ...doc, [section]: sectionList(doc, section).filter((item) => item?.id !== id) };
}

function withConstraint(doc: ProblemDoc, group: "hard" | "soft", key: string, value: unknown): ProblemDoc {
  const constraints = (doc.constraints ?? {}) as Record<string, unknown>;
  const existing = (constraints[group] ?? {}) as Record<string, unknown>;
  return {
    ...doc,
    constraints: { ...constraints, [group]: { ...existing, [key]: value } },
  };
}

/** Toggle a hard constraint flag (e.g. room_no_clash). */
export function setHardFlag(doc: ProblemDoc, flag: string, value: boolean): ProblemDoc {
  return withConstraint(doc, "hard", flag, value);
}

/** Set a soft constraint weight, 0–100 (0 disables it). */
export function setSoftWeight(doc: ProblemDoc, name: string, weight: number): ProblemDoc {
  return withConstraint(doc, "soft", name, weight);
}

/** Read a hard flag, falling back when it has never been set (defaults are on). */
export function getHardFlag(doc: ProblemDoc, flag: string, fallback: boolean): boolean {
  const group = (doc.constraints as { hard?: Record<string, unknown> } | undefined)?.hard;
  const value = group?.[flag];
  return typeof value === "boolean" ? value : fallback;
}

/** Read a soft weight, 0 when unset. */
export function getSoftWeight(doc: ProblemDoc, name: string): number {
  const group = (doc.constraints as { soft?: Record<string, unknown> } | undefined)?.soft;
  const value = group?.[name];
  return typeof value === "number" ? value : 0;
}

/* --- M7.1 advanced constraints (constraints.advanced + per-entity fields) --- */

function getAdvanced(doc: ProblemDoc): Record<string, unknown> {
  const constraints = (doc.constraints ?? {}) as Record<string, unknown>;
  return (constraints.advanced ?? {}) as Record<string, unknown>;
}

function withAdvanced(doc: ProblemDoc, key: string, value: unknown): ProblemDoc {
  const constraints = (doc.constraints ?? {}) as Record<string, unknown>;
  const advanced = (constraints.advanced ?? {}) as Record<string, unknown>;
  return { ...doc, constraints: { ...constraints, advanced: { ...advanced, [key]: value } } };
}

/** Read an advanced-constraint list ([] when missing or malformed). */
export function getAdvancedList(doc: ProblemDoc, key: string): unknown[] {
  const value = getAdvanced(doc)[key];
  return Array.isArray(value) ? value : [];
}

/** Append one item to an advanced-constraint list (e.g. a SubjectPair or break). */
export function appendAdvancedItem(doc: ProblemDoc, key: string, item: unknown): ProblemDoc {
  return withAdvanced(doc, key, [...getAdvancedList(doc, key), item]);
}

/** Remove the advanced-list item at index; an out-of-range index is a no-op. */
export function removeAdvancedItem(doc: ProblemDoc, key: string, index: number): ProblemDoc {
  const list = getAdvancedList(doc, key);
  if (index < 0 || index >= list.length) return { ...doc };
  return withAdvanced(doc, key, [...list.slice(0, index), ...list.slice(index + 1)]);
}

/** Replace an advanced-constraint list wholesale (soften.ts re-keying). */
export function setAdvancedList(doc: ProblemDoc, key: string, list: unknown[]): ProblemDoc {
  return withAdvanced(doc, key, list);
}

/** Read the hard teacher daily-cap map ({} when unset). */
export function getTeacherCaps(doc: ProblemDoc): Record<string, number> {
  const value = getAdvanced(doc).hard_teacher_daily_caps;
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return value as Record<string, number>;
}

/** Set a teacher's hard daily cap; cap=null removes the entry. */
export function setTeacherCap(doc: ProblemDoc, teacherId: string, cap: number | null): ProblemDoc {
  const caps = { ...getTeacherCaps(doc) };
  if (cap === null) delete caps[teacherId];
  else caps[teacherId] = cap;
  return withAdvanced(doc, "hard_teacher_daily_caps", caps);
}

/** Set (value) or clear (undefined) a field on one entity; an unknown id is a no-op. */
export function setEntityField(
  doc: ProblemDoc,
  section: EntitySection,
  id: string,
  field: string,
  value: unknown,
): ProblemDoc {
  const entity = sectionList(doc, section).find((item) => item?.id === id);
  if (!entity) return { ...doc };
  const next: Entity = { ...entity };
  if (value === undefined) delete next[field];
  else next[field] = value;
  return upsertEntity(doc, section, next);
}

/** One fixed placement: a subject pinned to a (day, slot), optionally in a
    specific room. Pin IDENTITY is the slot triple; the room is an attribute. */
export interface PinSlot {
  subjectId: string;
  day: string;
  slot: number;
  roomId?: string;
}

const matchesPin = (value: unknown, pin: PinSlot): boolean => {
  if (typeof value !== "object" || value === null) return false;
  const entry = value as Record<string, unknown>;
  return entry.subject_id === pin.subjectId && entry.day === pin.day && entry.slot === pin.slot;
};

/** Pin a subject to a slot via pre_assignments (upsert). A new pin appends;
    an existing pin at the slot is replaced only when the requested room
    differs - a bare re-pin (no roomId) keeps whatever room it carries. */
export function pinAssignment(doc: ProblemDoc, pin: PinSlot): ProblemDoc {
  const list = Array.isArray(doc.pre_assignments) ? doc.pre_assignments : [];
  const index = list.findIndex((entry) => matchesPin(entry, pin));
  if (index === -1) {
    const entry = { subject_id: pin.subjectId, day: pin.day, slot: pin.slot };
    const added = pin.roomId === undefined ? entry : { ...entry, room_id: pin.roomId };
    return { ...doc, pre_assignments: [...list, added] };
  }
  const existing = list[index] as Record<string, unknown>;
  if (pin.roomId === undefined || existing.room_id === pin.roomId) return { ...doc };
  const updated = { ...existing, room_id: pin.roomId };
  return { ...doc, pre_assignments: list.map((entry, i) => (i === index ? updated : entry)) };
}

/** Remove the exact (subject, day, slot) pin; every other entry survives. */
export function unpinAssignment(doc: ProblemDoc, pin: PinSlot): ProblemDoc {
  if (!Array.isArray(doc.pre_assignments)) return { ...doc };
  return { ...doc, pre_assignments: doc.pre_assignments.filter((entry) => !matchesPin(entry, pin)) };
}
