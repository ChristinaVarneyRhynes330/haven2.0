// Application-owned record operations. No dependency on a specific backend.
export function createEntityService(entities) {
  if (!entities) throw new TypeError("Entity provider required");
  function entity(name) {
    if (typeof name !== "string" || !Object.hasOwn(ENTITY_NAMES, name)) {
      throw new TypeError("Unknown entity: " + name);
    }
    return entities[name];
  }
  return Object.freeze({
    filter: (name, query = {}, options = {}) => entity(name).filter(query, options),
    get: (name, id) => entity(name).get(id),
    create: (name, record) => entity(name).create(record),
    update: (name, id, patch) => entity(name).update(id, patch),
    delete: (name, id) => entity(name).delete(id),
    bulkCreate: (name, records) => entity(name).bulkCreate(records),
  });
}

export const ENTITY_NAMES = Object.freeze({
  Affirmation: "affirmations", AiMemory: "ai_memories", BrainDump: "brain_dumps",
  Checkin: "checkins", Conversation: "conversations", Event: "events",
  LessonProgress: "lesson_progress", LifeArea: "life_areas", Note: "notes",
  Notification: "notifications", Profile: "profiles", ProgramDay: "program_days",
  Proposal: "proposals", Reminder: "reminders", Task: "tasks",
});
