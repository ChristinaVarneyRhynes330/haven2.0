// A data operation gets a stateless client pinned to the captured bearer token.
// The caller supplies the previously verified browser identity. If the token
// changes accounts during acquisition, reject before touching the database.
export async function openUserScope({ getToken, verifyToken, expectedUserId }) {
  if (typeof expectedUserId !== "string" || !expectedUserId) throw new Error("Verified user required");
  const token = await getToken();
  if (typeof token !== "string" || !token) throw new Error("Session ended before data operation");
  const scoped = await verifyToken(token);
  if (scoped?.user?.id !== expectedUserId || !scoped.entityService) {
    throw new Error("Account changed before data operation");
  }
  return scoped;
}
