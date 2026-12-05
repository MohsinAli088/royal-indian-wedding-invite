export function MusicToggle({ isPlaying, onToggle }) {
  return (
    <button
      id="music"
      type="button"
      aria-pressed={isPlaying ? 'true' : 'false'}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      onClick={onToggle}
      className={`music fixed right-4 bottom-4 z-[45] grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-gold text-[1.2rem] shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition-colors ${
        isPlaying ? 'bg-gold text-maroon-deep' : 'bg-maroon text-gold-soft'
      }`}
    >
      ♪
    </button>
  )
}
