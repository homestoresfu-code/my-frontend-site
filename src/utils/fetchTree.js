import { ref, get, child } from "firebase/database";
import { database } from "../firebaseConfig";

// Recursive function to build user tree
async function buildUserTree(uid, type, depth = 3) {
  if (!uid || depth === 0) return null;

  const dbRef = ref(database);
  const snapshot = await get(child(dbRef, `users/${uid}`));

  if (!snapshot.exists()) {
    console.warn("User not found:", uid);
    return null;
  }

  const user = snapshot.val();
  user.uid = uid;

  // Get left and right users
  const left = await buildUserTree(user.left, type, depth - 1);
  const right = await buildUserTree(user.right, type, depth - 1);

  return {
    ...user,
    children: [left, right].filter(Boolean), // only add if exists
  };
}

export default async function fetchTree(currentUserId, side = "left", type = "total") {
  const dbRef = ref(database);
  const rootSnap = await get(child(dbRef, `users/${currentUserId}`));

  if (!rootSnap.exists()) {
    console.warn("User not found:", currentUserId);
    return [];
  }

  const rootUser = rootSnap.val();
  const targetUID = side === "left" ? rootUser.left : rootUser.right;

  if (!targetUID) {
    return [];
  }

  const subtree = await buildUserTree(targetUID, type);
  return subtree ? [subtree] : [];
}
