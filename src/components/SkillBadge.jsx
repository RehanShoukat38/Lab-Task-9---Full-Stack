function SkillBadge({ label, color = '#15803d' }) {
  const badgeStyle = {
    backgroundColor: color,
    color: '#ffffff',
    padding: '3px 10px',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: 500,
    display: 'inline-block',
  }

  return <span style={badgeStyle}>{label}</span>
}

export default SkillBadge
