export function KeyboardShortcuts() {
  return (
    <div className="mt-8 p-4 border-3 border-secondary rounded-0 bg-secondary/10" data-testid="container-keyboard-shortcuts">
      <h4 className="text-sm font-semibold mb-3 pixel-text" style={{ color: '#000000' }}>KEYBOARD SHORTCUTS</h4>
      <div className="grid grid-cols-1 gap-2 text-xs pixel-text">
        <div className="flex items-center justify-between">
          <kbd className="px-2 py-1 bg-primary border-3 border-primary text-primary-foreground text-xs rounded-0">SPACE</kbd>
          <span className="text-right" style={{ color: '#ff7dc5' }}>START/PAUSE</span>
        </div>
        <div className="flex items-center justify-between">
          <kbd className="px-2 py-1 bg-secondary border-3 border-secondary text-secondary-foreground text-xs rounded-0">R</kbd>
          <span className="text-right" style={{ color: '#95cc85' }}>RESET</span>
        </div>
        <div className="flex items-center justify-between">
          <kbd className="px-2 py-1 bg-primary border-3 border-primary text-primary-foreground text-xs rounded-0">S</kbd>
          <span className="text-right" style={{ color: '#ff7dc5' }}>SETTINGS</span>
        </div>
        <div className="flex items-center justify-between">
          <kbd className="px-2 py-1 bg-secondary border-3 border-secondary text-secondary-foreground text-xs rounded-0">M</kbd>
          <span className="text-right" style={{ color: '#95cc85' }}>MUTE</span>
        </div>
      </div>
    </div>
  );
}
