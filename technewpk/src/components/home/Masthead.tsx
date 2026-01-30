export function Masthead() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="masthead">
      <h1 className="masthead-title">TechNewPk</h1>
      <p className="masthead-tagline">Pakistan's Tech Opportunities, Daily</p>
      <div className="mt-4 divider-thick max-w-xs mx-auto"></div>
      <p className="text-xs text-gray-400 mt-4 font-mono">{today}</p>
    </div>
  )
}
