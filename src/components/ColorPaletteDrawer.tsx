import { useState, useEffect } from 'react'

export interface ColorPalette {
  id: string
  name: string
  tag: string
  desc: string
  primary: string
  primaryDark: string
  primaryLight: string
  gold: string
  turmeric: string
  cream: string
  sand: string
  charcoal: string
}

export interface FontPair {
  id: string
  name: string
  category: string
  bodyFont: string
  headingFont: string
  previewText: string
}

export const corporateFontPairs: FontPair[] = [
  {
    id: 'dm-playfair',
    name: 'DM Sans + Playfair Display',
    category: '⭐ Corporate Modern & Editorial Serif (Default)',
    bodyFont: "'DM Sans', system-ui, sans-serif",
    headingFont: "'Playfair Display', Georgia, serif",
    previewText: 'Clean modern sans-serif body with luxury editorial headers.',
  },
  {
    id: 'inter-playfair',
    name: 'Inter + Playfair Display',
    category: '🏢 Enterprise Tech & Editorial Serif',
    bodyFont: "'Inter', system-ui, sans-serif",
    headingFont: "'Playfair Display', Georgia, serif",
    previewText: 'Ultra-clean enterprise UI typography paired with classic headers.',
  },
  {
    id: 'jakarta-lora',
    name: 'Plus Jakarta Sans + Lora',
    category: '✨ Premium Brand Sans & Executive Serif',
    bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
    headingFont: "'Lora', Georgia, serif",
    previewText: 'Geometric brand typography with elegant executive serif headings.',
  },
  {
    id: 'outfit-cinzel',
    name: 'Outfit + Cinzel',
    category: '👑 Sleek Corporate & Regal Luxury Serif',
    bodyFont: "'Outfit', system-ui, sans-serif",
    headingFont: "'Cinzel', Georgia, serif",
    previewText: 'Modern geometric corporate body with majestic serif headers.',
  },
  {
    id: 'inter-lora',
    name: 'Inter + Lora',
    category: '💼 Enterprise Tech & Classic Executive Serif',
    bodyFont: "'Inter', system-ui, sans-serif",
    headingFont: "'Lora', Georgia, serif",
    previewText: 'High-clarity enterprise text with distinguished serif headlines.',
  },
]

export const defaultColorPalettes: ColorPalette[] = [
  {
    id: 'reddish-pulse',
    name: 'Reddish Pulse (Current)',
    tag: '⭐ Default Warm Theme',
    desc: 'Deep crimson primary red with rich gold accents and warm cream backgrounds.',
    primary: '#C62828',
    primaryDark: '#8E0000',
    primaryLight: '#E53935',
    gold: '#FBC02D',
    turmeric: '#FF8F00',
    cream: '#F5F5DC',
    sand: '#EBE5C5',
    charcoal: '#1C1917',
  },
  {
    id: 'vibrant-orange-crop',
    name: 'Vibrant Orange Crop',
    tag: '🍊 Demo Orange Palette',
    desc: 'Rich crop orange primary with deep roasted accents and warm oat cream.',
    primary: '#E55325',
    primaryDark: '#9E2A00',
    primaryLight: '#FF7043',
    gold: '#FFA000',
    turmeric: '#FF6F00',
    cream: '#FAF4E8',
    sand: '#ECE0CD',
    charcoal: '#261C14',
  },
  {
    id: 'golden-harvest',
    name: 'Golden Harvest Amber',
    tag: '🌾 Honey Gold Theme',
    desc: 'Golden amber harvest primary with warm honey gold and wheat cream.',
    primary: '#D97706',
    primaryDark: '#92400E',
    primaryLight: '#F59E0B',
    gold: '#F59E0B',
    turmeric: '#D97706',
    cream: '#FEF3C7',
    sand: '#FDE68A',
    charcoal: '#451A03',
  },
  {
    id: 'spicy-terracotta',
    name: 'Spicy Terracotta Red',
    tag: '🌶️ Deep Terracotta Theme',
    desc: 'Deep terracotta crimson with rich fiery accents and warm oat cream.',
    primary: '#B91C1C',
    primaryDark: '#7F1D1D',
    primaryLight: '#EF4444',
    gold: '#F59E0B',
    turmeric: '#EA580C',
    cream: '#FFF7ED',
    sand: '#FFEDD5',
    charcoal: '#27100B',
  },
  {
    id: 'royal-saffron-maroon',
    name: 'Royal Saffron Maroon',
    tag: '👑 Saffron Burgundy Theme',
    desc: 'Royal saffron maroon primary with rich burgundy and bright golden highlights.',
    primary: '#9F1239',
    primaryDark: '#4C0519',
    primaryLight: '#E11D48',
    gold: '#FACC15',
    turmeric: '#D97706',
    cream: '#FFF1F2',
    sand: '#FFE4E6',
    charcoal: '#1F1115',
  },
]

export default function ColorPaletteDrawer() {
  const [isOpen, setIsOpen] = useState(false)
  const [activePaletteId, setActivePaletteId] = useState<string>('reddish-pulse')
  const [selectedFontId, setSelectedFontId] = useState<string>('dm-playfair')
  
  // Custom Palette Generator State
  const [showCustomBuilder, setShowCustomBuilder] = useState(false)
  const [pasteHexInput, setPasteHexInput] = useState('')
  const [customName, setCustomName] = useState('My Custom Palette')
  const [customPrimary, setCustomPrimary] = useState('#D97706')
  const [customPrimaryDark, setCustomPrimaryDark] = useState('#92400E')
  const [customGold, setCustomGold] = useState('#F59E0B')
  const [customCream, setCustomCream] = useState('#FEF3C7')
  const [customSand, setCustomSand] = useState('#FDE68A')
  const [customCharcoal, setCustomCharcoal] = useState('#1C1917')
  const [userCustomPalettes, setUserCustomPalettes] = useState<ColorPalette[]>([])

  // Combined Palettes List (Default + User Custom)
  const allPalettes = [...defaultColorPalettes, ...userCustomPalettes]

  // Apply palette to document :root CSS variables
  const applyPalette = (palette: ColorPalette) => {
    setActivePaletteId(palette.id)
    const root = document.documentElement
    root.style.setProperty('--color-primary', palette.primary)
    root.style.setProperty('--color-primary-dark', palette.primaryDark)
    root.style.setProperty('--color-primary-light', palette.primaryLight || palette.primary)
    root.style.setProperty('--color-gold', palette.gold)
    root.style.setProperty('--color-turmeric', palette.turmeric || palette.gold)
    root.style.setProperty('--color-cream', palette.cream)
    root.style.setProperty('--color-sand', palette.sand)
    root.style.setProperty('--color-charcoal', palette.charcoal)
    localStorage.setItem('laxmi_theme_palette', palette.id)
  }

  // Apply Font Family Pair
  const applyFontPair = (fontPair: FontPair) => {
    setSelectedFontId(fontPair.id)
    const root = document.documentElement
    root.style.setProperty('--font-body', fontPair.bodyFont)
    root.style.setProperty('--font-heading', fontPair.headingFont)
    localStorage.setItem('laxmi_theme_font', fontPair.id)
  }

  // Parse pasted color string (e.g., "#C62828, #8E0000, #FBC02D, #F5F5DC, #EBE5C5, #1C1917")
  const handleParsePastedColors = (input: string) => {
    setPasteHexInput(input)
    const hexes = input.match(/#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})/g) || []
    if (hexes.length >= 1) setCustomPrimary(hexes[0])
    if (hexes.length >= 2) setCustomPrimaryDark(hexes[1])
    if (hexes.length >= 3) setCustomGold(hexes[2])
    if (hexes.length >= 4) setCustomCream(hexes[3])
    if (hexes.length >= 5) setCustomSand(hexes[4])
    if (hexes.length >= 6) setCustomCharcoal(hexes[5])
  }

  // Create & Save Custom Palette
  const handleSaveCustomPalette = () => {
    const newPalette: ColorPalette = {
      id: `custom-${Date.now()}`,
      name: customName || 'Custom Color Palette',
      tag: '✨ User Custom Theme',
      desc: 'User created custom color scheme.',
      primary: customPrimary,
      primaryDark: customPrimaryDark,
      primaryLight: customPrimary,
      gold: customGold,
      turmeric: customGold,
      cream: customCream,
      sand: customSand,
      charcoal: customCharcoal,
    }

    const updated = [newPalette, ...userCustomPalettes]
    setUserCustomPalettes(updated)
    localStorage.setItem('laxmi_custom_palettes', JSON.stringify(updated))
    applyPalette(newPalette)
    setShowCustomBuilder(false)
  }

  // Restore saved settings on mount
  useEffect(() => {
    // Restore custom user palettes
    const savedCustom = localStorage.getItem('laxmi_custom_palettes')
    let parsedCustom: ColorPalette[] = []
    if (savedCustom) {
      try {
        parsedCustom = JSON.parse(savedCustom)
        setUserCustomPalettes(parsedCustom)
      } catch (e) {
        console.error('Failed to parse custom palettes', e)
      }
    }

    // Restore selected palette
    const savedPaletteId = localStorage.getItem('laxmi_theme_palette')
    if (savedPaletteId) {
      const found = [...defaultColorPalettes, ...parsedCustom].find((p) => p.id === savedPaletteId)
      if (found) {
        applyPalette(found)
      }
    }

    // Restore selected font
    const savedFontId = localStorage.getItem('laxmi_theme_font')
    if (savedFontId) {
      const foundFont = corporateFontPairs.find((f) => f.id === savedFontId)
      if (foundFont) {
        applyFontPair(foundFont)
      }
    }
  }, [])

  return (
    <>
      {/* ─── Floating Edge Trigger Button on Right Screen Edge ───────────────── */}
      <div className="fixed right-0 top-1/4 z-50">
        <button
          onClick={() => setIsOpen(true)}
          title="Open Theme & Font Customizer"
          aria-label="Toggle Theme & Font Customizer Modal"
          className="bg-primary-dark/95 text-gold border-l border-t border-b border-gold/40 shadow-2xl rounded-l-2xl px-3 py-3.5 flex flex-col items-center gap-1 cursor-pointer hover:bg-gold hover:text-charcoal transition-all duration-300 active:scale-95 group"
        >
          <span className="text-lg animate-bounce">🎨</span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-center hidden sm:block">
            Themes
          </span>
        </button>
      </div>

      {/* ─── Centered Theme & Font Customizer Modal Overlay ──────────────────── */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div
            className="bg-[#FBF8F3] border border-sand/80 shadow-2xl rounded-3xl max-w-4xl w-full p-6 sm:p-8 max-h-[90vh] flex flex-col justify-between relative overflow-hidden text-charcoal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 mb-5 border-b border-sand/80 shrink-0">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-charcoal font-bold text-xs mb-1.5 border border-gold/30">
                  <span>🎨 Website Theme & Typography Studio</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                  Customize Colors & Corporate Fonts
                </h2>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-full bg-cream border border-sand hover:bg-gold hover:text-charcoal flex items-center justify-center text-sm font-bold transition-all shadow-sm shrink-0"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Content Container */}
            <div className="overflow-y-auto max-h-[66vh] pr-2 space-y-6">

              {/* ─── SECTION 1: CORPORATE FONT FAMILY SELECTBOX (ON TOP) ─────────── */}
              <div className="bg-white/90 backdrop-blur-md border border-sand/80 rounded-2xl p-5 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <label className="font-serif text-base font-bold text-charcoal flex items-center gap-2">
                    <span>🔤</span> Corporate Typography & Font Family
                  </label>
                  <span className="text-[11px] font-bold text-gold bg-gold/15 px-2.5 py-0.5 rounded-full border border-gold/25">
                    Live Font Preview
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <div>
                    <select
                      value={selectedFontId}
                      onChange={(e) => {
                        const found = corporateFontPairs.find((f) => f.id === e.target.value)
                        if (found) applyFontPair(found)
                      }}
                      className="w-full bg-cream border border-sand hover:border-gold focus:border-gold rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold text-charcoal shadow-xs cursor-pointer outline-none transition-colors"
                    >
                      {corporateFontPairs.map((font) => (
                        <option key={font.id} value={font.id}>
                          {font.name} — {font.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Active Font Description Box */}
                  <div className="bg-cream/60 border border-sand/70 rounded-xl p-3">
                    <p className="text-xs text-charcoal/80 leading-snug">
                      <strong>Active Typography:</strong>{' '}
                      {corporateFontPairs.find((f) => f.id === selectedFontId)?.previewText}
                    </p>
                  </div>
                </div>
              </div>

              {/* ─── SECTION 2: COLOR PALETTES GRID ───────────────────────────────── */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-base font-bold text-charcoal flex items-center gap-2">
                    <span>🎨</span> Select Color Palette
                  </h3>
                  <button
                    onClick={() => setShowCustomBuilder(!showCustomBuilder)}
                    className="px-3.5 py-1.5 rounded-xl bg-gold/15 hover:bg-gold text-charcoal font-bold text-xs border border-gold/30 transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    <span>{showCustomBuilder ? '✕ Close Builder' : '➕ Add Custom Palette'}</span>
                  </button>
                </div>

                {/* ─── CUSTOM PALETTE GENERATOR / COPY-PASTE BUILDER ─────────────── */}
                {showCustomBuilder && (
                  <div className="bg-white border-2 border-gold/60 rounded-2xl p-5 mb-5 shadow-lg animate-fade-in space-y-4">
                    <div className="flex items-center justify-between border-b border-sand pb-3">
                      <h4 className="font-serif text-sm font-bold text-charcoal flex items-center gap-2">
                        <span>✨</span> Custom Palette Generator & Copy/Paste
                      </h4>
                      <span className="text-[10px] text-charcoal/60">Auto-parses hex codes</span>
                    </div>

                    {/* Quick Paste Field */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        📋 Copy/Paste Color Hex List (e.g. from Coolors / Adobe Color)
                      </label>
                      <input
                        type="text"
                        placeholder="Paste colors like: #E55325, #9E2A00, #FFA000, #FAF4E8, #ECE0CD, #261C14"
                        value={pasteHexInput}
                        onChange={(e) => handleParsePastedColors(e.target.value)}
                        className="w-full bg-cream border border-sand focus:border-gold rounded-xl px-3.5 py-2.5 text-xs text-charcoal outline-none shadow-xs font-mono"
                      />
                    </div>

                    {/* Custom Name */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal mb-1">
                        🏷️ Palette Name
                      </label>
                      <input
                        type="text"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        className="w-full bg-cream border border-sand focus:border-gold rounded-xl px-3.5 py-2 text-xs text-charcoal outline-none shadow-xs"
                      />
                    </div>

                    {/* 6 Manual Color Hex Pickers */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-charcoal/70 mb-1">Primary</label>
                        <div className="flex items-center gap-1 bg-cream p-1.5 rounded-lg border border-sand">
                          <input type="color" value={customPrimary} onChange={(e) => setCustomPrimary(e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0" />
                          <input type="text" value={customPrimary} onChange={(e) => setCustomPrimary(e.target.value)} className="w-full text-[10px] font-mono bg-transparent border-0 outline-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-charcoal/70 mb-1">Primary Dark</label>
                        <div className="flex items-center gap-1 bg-cream p-1.5 rounded-lg border border-sand">
                          <input type="color" value={customPrimaryDark} onChange={(e) => setCustomPrimaryDark(e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0" />
                          <input type="text" value={customPrimaryDark} onChange={(e) => setCustomPrimaryDark(e.target.value)} className="w-full text-[10px] font-mono bg-transparent border-0 outline-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-charcoal/70 mb-1">Gold Accent</label>
                        <div className="flex items-center gap-1 bg-cream p-1.5 rounded-lg border border-sand">
                          <input type="color" value={customGold} onChange={(e) => setCustomGold(e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0" />
                          <input type="text" value={customGold} onChange={(e) => setCustomGold(e.target.value)} className="w-full text-[10px] font-mono bg-transparent border-0 outline-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-charcoal/70 mb-1">Cream BG</label>
                        <div className="flex items-center gap-1 bg-cream p-1.5 rounded-lg border border-sand">
                          <input type="color" value={customCream} onChange={(e) => setCustomCream(e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0" />
                          <input type="text" value={customCream} onChange={(e) => setCustomCream(e.target.value)} className="w-full text-[10px] font-mono bg-transparent border-0 outline-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-charcoal/70 mb-1">Sand Border</label>
                        <div className="flex items-center gap-1 bg-cream p-1.5 rounded-lg border border-sand">
                          <input type="color" value={customSand} onChange={(e) => setCustomSand(e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0" />
                          <input type="text" value={customSand} onChange={(e) => setCustomSand(e.target.value)} className="w-full text-[10px] font-mono bg-transparent border-0 outline-none" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-charcoal/70 mb-1">Charcoal Text</label>
                        <div className="flex items-center gap-1 bg-cream p-1.5 rounded-lg border border-sand">
                          <input type="color" value={customCharcoal} onChange={(e) => setCustomCharcoal(e.target.value)} className="w-6 h-6 rounded cursor-pointer border-0" />
                          <input type="text" value={customCharcoal} onChange={(e) => setCustomCharcoal(e.target.value)} className="w-full text-[10px] font-mono bg-transparent border-0 outline-none" />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleSaveCustomPalette}
                      className="w-full py-2.5 bg-primary text-white font-bold text-xs rounded-xl hover:bg-primary-dark transition-all shadow-md"
                    >
                      ✓ Apply & Save Custom Palette
                    </button>
                  </div>
                )}

                {/* Responsive 2/3 Column Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {allPalettes.map((palette) => {
                    const isSelected = palette.id === activePaletteId

                    return (
                      <div
                        key={palette.id}
                        onClick={() => applyPalette(palette)}
                        className={`group relative rounded-2xl border p-4 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'border-gold bg-white ring-2 ring-gold/50 shadow-xl -translate-y-1'
                            : 'border-sand/80 hover:border-gold/60 bg-white/70 hover:bg-white hover:shadow-lg hover:-translate-y-1'
                        }`}
                      >
                        <div>
                          {/* Palette Header & Tag */}
                          <div className="flex items-start justify-between gap-2 mb-2.5">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-gold bg-gold/15 px-2.5 py-0.5 rounded-full border border-gold/25 block mb-1">
                                {palette.tag}
                              </span>
                              <h4 className="font-serif text-sm font-bold text-charcoal group-hover:text-primary transition-colors">
                                {palette.name}
                              </h4>
                            </div>

                            {isSelected && (
                              <span className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shrink-0 shadow-sm border border-gold">
                                ✓
                              </span>
                            )}
                          </div>

                          <p className="text-[11px] text-charcoal/65 leading-relaxed mb-3 line-clamp-2">
                            {palette.desc}
                          </p>

                          {/* Hero Color Gradient Bar Swatch */}
                          <div className="h-8 rounded-xl overflow-hidden shadow-inner border border-black/10 flex mb-3">
                            <div className="h-full flex-1" style={{ backgroundColor: palette.primary }} title="Primary" />
                            <div className="h-full flex-1" style={{ backgroundColor: palette.primaryDark }} title="Primary Dark" />
                            <div className="h-full flex-1" style={{ backgroundColor: palette.gold }} title="Gold" />
                            <div className="h-full flex-1" style={{ backgroundColor: palette.cream }} title="Cream" />
                          </div>
                        </div>

                        {/* Apply Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            applyPalette(palette)
                          }}
                          className={`w-full py-2 text-xs font-bold rounded-xl transition-all duration-200 shadow-xs flex items-center justify-center gap-1.5 ${
                            isSelected
                              ? 'bg-primary text-white shadow-md'
                              : 'bg-cream text-charcoal hover:bg-gold hover:text-charcoal border border-sand'
                          }`}
                        >
                          {isSelected ? '✓ Active Theme' : 'Apply Theme'}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="mt-5 pt-4 border-t border-sand/80 flex items-center justify-between shrink-0">
              <span className="text-xs text-charcoal/60">
                Active Theme: <strong className="text-charcoal">{allPalettes.find((p) => p.id === activePaletteId)?.name}</strong>
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-xl hover:bg-primary-dark transition-all shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
