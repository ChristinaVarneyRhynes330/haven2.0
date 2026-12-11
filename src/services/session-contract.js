// Base44 compatibility session boundary. No Supabase session is selected yet.
export function createBase44SessionService(auth) {
  if (!auth) throw new TypeError("Auth provider required");
  return Object.freeze({
    async resolve() {
      if (!auth.hasToken()) return { user: null, error: null };
      try {
        return { user: await auth.me(), error: null };
      } catch (err) {
        if (err?.data?.extra_data?.reason === "user_not_registered") {
          return { user: null, error: { type: "user_not_registered", message: "Not registered" } };
        }
        if (err?.status === 401 || err?.status === 403) return { user: null, error: null };
        throw err;
      }
    },
    logout: (destination) => auth.logout(destination),
    redirectToLogin: (destination) => auth.redirectToLogin(destination),
  });
}
