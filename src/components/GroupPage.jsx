import { useState, useEffect } from "react";
import { db } from "../firebase";
import { Link, useParams } from "react-router-dom";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import GroupChat from "./GroupChat";

export default function GroupPage() {
  const { groupId } = useParams();
  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);
  const [userNames, setUserNames] = useState({});

  useEffect(() => {
    const fetchGroupData = async () => {
      const groupDoc = await getDoc(doc(db, "groups", groupId));
      if (groupDoc.exists()) setGroup(groupDoc.data());

      const memberSnap = await getDocs(collection(db, "groups", groupId, "groupMembers"));
      const membersData = memberSnap.docs.map(doc => doc.data());
      setMembers(membersData);

      // Fetch display names for all members
      const names = {};
      await Promise.all(
        membersData.map(async (m) => {
          const userDoc = await getDoc(doc(db, "users", m.userId));
          names[m.userId] = userDoc.exists() ? userDoc.data().displayName || m.userId : m.userId;
        })
      );
      setUserNames(names);
    };
    fetchGroupData();
  }, [groupId]);

  if (!group) return <p>Loading...</p>;

  return (
    <div>
      <h2>{group.name}</h2>
      <p>{group.description}</p>
      <h3>Members</h3>
      <ul>
        {members.map((m, idx) => (
          <li key={idx}>
            {userNames[m.userId] || m.userId} ({m.role})
          </li>
        ))}
      </ul>

      {/* Group Chat */}
      <GroupChat groupId={groupId} />
      <Link
        to={`/group/${groupId}/create-event`}
        className="bg-green-500 text-white px-3 py-1 rounded"
      >
        Create Event
      </Link>
    </div>
  );
}