// Subtle atmospheric twilight wash and fine grain (static, lightweight, zero distraction).
export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-wash" />
      <div className="grain" />
    </div>
  )
}
