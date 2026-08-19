function Card({
  id,
  name,
  username,
  email,
  age,
  gender,
  department,
  country,
  phone,
  active,
  newsletter,
  skills,
}) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>ID: {id}</p>
      <p>Username: {username}</p>
      <p>Email: {email}</p>
      <p>Country: {country}</p>
      <p>Phone: {phone}</p>
      <p>Website:{website}</p>
    </div>
  );
}

export default Card;
