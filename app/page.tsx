// import { User } from "@/types/user";
// import Link from "next/link";

// export default async function Home() {
//     const res  = await fetch("https://jsonplaceholder.typicode.com/users")
//     let data = await res.json()
//   return <div>
//         {

//           data.map((el:User)=> <Link href={`/users/${el.id}`}>{el.name}</Link>)
//         }
//   </div>;
// }

import { User } from "@/types/user";
import Link from "next/link";

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "0 10px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>Users List</h1>
      <div style={{ display: "grid", gap: "15px" }}>
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/users/${user.id}`}
            style={{
              display: "block",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              background: "#fafafa",
              textDecoration: "none",
              color: "#000",
            }}
          >
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}