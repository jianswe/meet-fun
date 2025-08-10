import { useState } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function CreateGroup() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!auth.currentUser) {
      alert("Please sign in first");
      return;
    }

    try {
      // 1. Create the group
      const groupRef = await addDoc(collection(db, "groups"), {
        name,
        description,
        createdAt: serverTimestamp(),
        createdBy: auth.currentUser.uid,
        memberCount: 1,
        tags: [],
      });

      // 2. Add creator as owner in groupMembers subcollection
      const memberRef = doc(db, "groups", groupRef.id, "groupMembers", auth.currentUser.uid);
      await setDoc(memberRef, {
        userId: auth.currentUser.uid,
        role: "owner",
        joinedAt: serverTimestamp(),
        status: "active",
      });

      alert("Group created!");
      navigate(`/group/${groupRef.id}`);
    } catch (error) {
      console.error("Error creating group:", error);
      alert("Failed to create group");
    }
  };

  return (
    <div>
      <h2>Create New Group</h2>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Group name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br />
        <button type="submit">Create Group</button>
      </form>
    </div>
  );
}
