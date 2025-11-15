import Link from 'next/link';

export default async function UserList() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const users = await res.json();

  return (
    <div style={{padding:'40px'}}>
      <h1 style={{fontSize:'28px',marginBottom:'20px'}}>Users</h1>
      <div style={{display:'grid',gap:'20px',gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))'}}>
        {users.map((u: any) => (
          <Link key={u.id} href={`/users/${u.id}`} style={{
            padding:'20px',
            border:'1px solid #ddd',
            borderRadius:'10px',
            background:'#fafafa',
            display:'block'
          }}>
            <h2>{u.name}</h2>
            <p>{u.email}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}