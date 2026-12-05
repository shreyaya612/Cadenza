// Minimal warm paper grain layer — no moving or glowing background elements.
export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="grain" />
    </div>
  )
}
