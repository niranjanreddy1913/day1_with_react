function ProfileCard({ name, role, email }) {
  return (
    <div className="profile-card">
      <div className="avatar">{name.charAt(0)}</div>
      <h3>{name}</h3>
      <p className="role">{role}</p>
      <p className="email">✉ {email}</p>
    </div>
  )
}

export default ProfileCard