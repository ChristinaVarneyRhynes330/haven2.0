// Only old Settings code imports this alias. Fail closed if any legacy path is reached.
export const base44 = new Proxy({}, {get() {throw new Error("Base44 is unavailable in the independent pilot");}});
