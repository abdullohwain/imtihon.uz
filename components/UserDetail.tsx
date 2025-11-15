export default async function UserDetail({ id }: {id:string}) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user = await res.json();

  return (
    <div style={{padding:'40px'}}>
      <h1>User Detail</h1>
      <div style={{marginTop:'20px'}}>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Website:</b> {user.website}</p>
      </div>
    </div>
  );
}