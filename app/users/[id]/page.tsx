import { User } from "@/types/user";

interface Props {
  params: Promise<{ id: string }>;
}

async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return res.json();
}

export default async function UserPage({ params }: Props) {
  let id = (await params).id
  const user = await getUser(id);

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
      <p><span className="font-semibold">Username:</span> {user.username}</p>
      <p><span className="font-semibold">Email:</span> {user.email}</p>
      <p><span className="font-semibold">Phone:</span> {user.phone}</p>
      <p><span className="font-semibold">Website:</span> {user.website}</p>

      <a href="/users" className="text-blue-600 mt-4 inline-block hover:underline">
        ← Back
      </a>
    </div>
  );
}
