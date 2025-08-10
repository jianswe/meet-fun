import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { db, auth } from "../firebase";
import { collection, getDocs, doc, setDoc, serverTimestamp, getDoc } from "firebase/firestore";

export default function GroupList() {
  const [groups, setGroups] = useState([]);
  const [joinedGroups, setJoinedGroups] = useState({});
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setUserId(auth.currentUser ? auth.currentUser.uid : null);
  }, [auth.currentUser]);

  useEffect(() => {
    const fetchGroups = async () => {
      const snap = await getDocs(collection(db, "groups"));
      setGroups(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchGroups();
  }, []);

  useEffect(() => {
    const fetchJoinedGroups = async () => {
      if (!auth.currentUser) {
        setJoinedGroups({});
        return;
      }
      const userId = auth.currentUser.uid;
      const joined = {};
      for (const group of groups) {
        const memberRef = doc(db, "groups", group.id, "groupMembers", userId);
        const memberSnap = await getDoc(memberRef);
        if (memberSnap.exists()) {
          joined[group.id] = true;
        }
      }
      setJoinedGroups(joined);
    };
    fetchJoinedGroups();
    // Only refetch when groups or user changes
    // eslint-disable-next-line
  }, [groups, auth.currentUser]);

  const joinGroup = async (groupId) => {
    if (!auth.currentUser) return alert("Please sign in first");

    const memberRef = doc(db, "groups", groupId, "groupMembers", auth.currentUser.uid);
    await setDoc(memberRef, {
      userId: auth.currentUser.uid,
      role: "member",
      joinedAt: serverTimestamp(),
      status: "active"
    });

    setJoinedGroups(prev => ({ ...prev, [groupId]: true }));
    alert("You joined the group!");
  };

  return (
    <div>
      <h2>Groups</h2>
      {groups.map((group) => (
        <div key={group.id} style={{ border: "1px solid #ccc", padding: 10, margin: 5 }}>
          <h3>{group.name}</h3>
          <p>{group.description}</p>
          {userId && group.creatorId === userId ? (
            <button onClick={() => navigate(`/group/${group.id}`)}>Created</button>
          ) : joinedGroups[group.id] ? (
            <button onClick={() => navigate(`/group/${group.id}`)}>Joined</button>
          ) : (
            <button onClick={() => joinGroup(group.id)}>Join Group</button>
          )}
        </div>
      ))}
    </div>
  );
}