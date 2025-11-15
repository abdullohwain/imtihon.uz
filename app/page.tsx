import { User } from "@/types/user";
import Link from "next/link";

export default async function Home() {
    const res  = await fetch("https://jsonplaceholder.typicode.com/users")
    let data = await res.json()
  return <div>
        {

          data.map((el:User)=> <Link href={`/users/${el.id}`}>{el.name}</Link>)
        }
  </div>;
}