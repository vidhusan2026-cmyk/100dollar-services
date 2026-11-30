import { cn } from '../lib/utils'
import type { PortfolioProject } from '../data/portfolio'

type PortfolioVisualProps = {
  project: PortfolioProject
  className?: string
}

const waveform = [18, 42, 30, 62, 38, 74, 52, 88, 44, 66, 28, 54, 34, 70, 22, 48]

export function PortfolioVisual({ project, className }: PortfolioVisualProps) {
  const { background, foreground, accent } = project.palette

  return (
    <div
      aria-hidden="true"
      className={cn('relative h-full w-full overflow-hidden select-none', className)}
      style={{ background, color: foreground, containerType: 'inline-size' }}
    >
      {project.layout === 'editorial' && (
        <div className="absolute inset-0 p-[5.5cqw]">
          <div className="flex items-center justify-between text-[1.9cqw] font-medium uppercase tracking-[0.22em] opacity-80">
            <span>Studio</span>
            <span>Work&nbsp;&nbsp;About&nbsp;&nbsp;Contact</span>
          </div>
          <div className="mt-[8cqw] grid grid-cols-[1.15fr_0.85fr] gap-[4cqw]">
            <div>
              <p className="font-display text-[10cqw] leading-[0.88] tracking-[-0.02em]">
                Space,
                <br />
                light,
                <br />
                <span className="italic" style={{ color: accent }}>
                  structure.
                </span>
              </p>
              <p className="mt-[4cqw] max-w-[34cqw] text-[2.15cqw] leading-[1.5] opacity-80">
                A quiet editorial system for an architecture practice. Selected work, clearly told.
              </p>
            </div>
            <div className="relative mt-[1cqw] h-[33cqw]">
              <div
                className="absolute inset-x-0 top-0 h-[23cqw] rounded-[0.5cqw]"
                style={{ background: `linear-gradient(145deg, ${accent}, ${foreground})` }}
              />
              <div
                className="absolute bottom-0 right-0 h-[12cqw] w-[72%] border"
                style={{ borderColor: `${foreground}30`, background: `${foreground}0c` }}
              />
              <div
                className="absolute bottom-[2cqw] left-[-2cqw] h-[7cqw] w-[9cqw]"
                style={{ background: `${foreground}12` }}
              />
            </div>
          </div>
          <div
            className="absolute inset-x-[5.5cqw] bottom-[4.5cqw] flex items-center justify-between border-t pt-[2cqw] text-[1.7cqw] uppercase tracking-[0.18em] opacity-80"
            style={{ borderColor: `${foreground}25` }}
          >
            <span>Concept portfolio</span>
            <span>Web / 2026</span>
          </div>
        </div>
      )}

      {project.layout === 'store' && (
        <div className="absolute inset-0 flex flex-col p-[5cqw]">
          <div className="flex items-center justify-between">
            <span className="font-display text-[4cqw] leading-none">Field Notes</span>
            <div className="flex items-center gap-[3cqw] text-[1.8cqw] uppercase tracking-[0.16em] opacity-80">
              <span>Shop</span>
              <span>Story</span>
              <span>Cart (0)</span>
            </div>
          </div>
          <div className="mt-[5cqw] flex items-end justify-between gap-[3cqw]">
            <p className="max-w-[46cqw] font-display text-[6.4cqw] leading-[0.95]">
              Coffee for slow mornings.
            </p>
            <span
              className="mb-[1cqw] rounded-full px-[2.6cqw] py-[1.3cqw] text-[1.65cqw] font-semibold uppercase tracking-[0.14em]"
              style={{ background: foreground, color: background }}
            >
              Shop the range
            </span>
          </div>
          <div className="mt-[5cqw] grid flex-1 grid-cols-3 gap-[2.6cqw]">
            {[
              { name: 'House blend', note: 'Chocolate · almond', tone: accent },
              { name: 'Single origin', note: 'Citrus · floral', tone: '#8ba6bf' },
              { name: 'Evening decaf', note: 'Cocoa · caramel', tone: '#5f7285' },
            ].map((product) => (
              <div key={product.name} className="flex flex-col">
                <div
                  className="relative flex flex-1 items-center justify-center rounded-[0.6cqw]"
                  style={{ background: `${foreground}0a` }}
                >
                  <div
                    className="relative h-[15cqw] w-[9.5cqw] rounded-t-[0.5cqw] rounded-b-[1.2cqw] shadow-sm"
                    style={{ background: product.tone }}
                  >
                    <div
                      className="absolute left-[1.4cqw] top-[1.8cqw] h-[1cqw] w-[6.7cqw]"
                      style={{ background: `${background}90` }}
                    />
                  </div>
                </div>
                <div className="mt-[1.8cqw] flex items-center justify-between text-[1.75cqw]">
                  <span className="font-medium">{product.name}</span>
                  <span className="opacity-75">→</span>
                </div>
                <span className="mt-[0.5cqw] text-[1.4cqw] opacity-80">{product.note}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {project.layout === 'dashboard' && (
        <div className="absolute inset-0 flex text-[1.7cqw]">
          <div
            className="flex w-[17%] flex-col border-r p-[2.4cqw]"
            style={{ borderColor: `${foreground}14`, background: `${foreground}06` }}
          >
            <div className="flex items-center gap-[1.2cqw]">
              <span className="grid size-[2.4cqw] place-items-center rounded-[0.5cqw]" style={{ background: accent, color: background }}>
                <span className="text-[1.2cqw] font-bold">N</span>
              </span>
              <span className="text-[1.8cqw] font-semibold">Northline</span>
            </div>
            <div className="mt-[4cqw] space-y-[2.4cqw]">
              {['Overview', 'Shipments', 'Exceptions', 'Team', 'Reports'].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-[1.2cqw] rounded-[0.4cqw] px-[1cqw] py-[0.7cqw]"
                  style={index === 0 ? { background: `${accent}18`, color: accent } : { opacity: 0.8 }}
                >
                  <span className="size-[1.1cqw] rounded-[0.2cqw] border" style={{ borderColor: 'currentColor' }} />
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-auto flex items-center gap-[1.1cqw] opacity-45">
              <span className="size-[2.2cqw] rounded-full" style={{ background: `${foreground}30` }} />
              <div>
                <div className="h-[0.5cqw] w-[5cqw] rounded" style={{ background: foreground }} />
                <div className="mt-[0.5cqw] h-[0.4cqw] w-[3.5cqw] rounded opacity-40" style={{ background: foreground }} />
              </div>
            </div>
          </div>
          <div className="flex-1 p-[3.2cqw]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[2.7cqw] font-semibold">Operations overview</p>
                <p className="mt-[0.7cqw] text-[1.5cqw] opacity-75">Wednesday, 14 May · All regions</p>
              </div>
              <span
                className="rounded-full border px-[1.8cqw] py-[0.8cqw] text-[1.4cqw]"
                style={{ borderColor: `${foreground}20`, opacity: 0.8 }}
              >
                Export
              </span>
            </div>
            <div className="mt-[2.8cqw] grid grid-cols-3 gap-[1.8cqw]">
              {[
                { label: 'On-time delivery', value: '96.4%', delta: '+2.1' },
                { label: 'Open exceptions', value: '18', delta: '−6' },
                { label: 'Active shipments', value: '1,284', delta: '+84' },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[0.7cqw] border p-[2cqw]"
                  style={{ borderColor: `${foreground}14`, background: `${foreground}05` }}
                >
                  <p className="text-[1.4cqw] opacity-75">{metric.label}</p>
                  <div className="mt-[1.4cqw] flex items-end justify-between">
                    <span className="text-[3.2cqw] font-semibold leading-none">{metric.value}</span>
                    <span className="text-[1.3cqw]" style={{ color: accent }}>
                      {metric.delta}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-[2cqw] grid grid-cols-[1.3fr_0.7fr] gap-[1.8cqw]">
              <div
                className="rounded-[0.7cqw] border p-[2cqw]"
                style={{ borderColor: `${foreground}14`, background: `${foreground}05` }}
              >
                <div className="flex items-center justify-between text-[1.4cqw] opacity-80">
                  <span>Weekly volume</span>
                  <span>Last 8 weeks</span>
                </div>
                <div className="mt-[2cqw] flex h-[13cqw] items-end gap-[1.2cqw]">
                  {[38, 52, 46, 68, 58, 76, 64, 88].map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-[0.3cqw]"
                      style={{
                        height: `${height}%`,
                        background: index === 7 ? accent : `${foreground}22`,
                      }}
                    />
                  ))}
                </div>
              </div>
              <div
                className="rounded-[0.7cqw] border p-[2cqw]"
                style={{ borderColor: `${foreground}14`, background: `${foreground}05` }}
              >
                <p className="text-[1.4cqw] opacity-80">Exceptions</p>
                <div className="mt-[1.8cqw] space-y-[1.5cqw]">
                  {[
                    ['Customs hold', '4'],
                    ['Address issue', '3'],
                    ['Late pickup', '2'],
                  ].map(([label, count]) => (
                    <div key={label} className="flex items-center justify-between text-[1.35cqw]">
                      <span className="opacity-80">{label}</span>
                      <span
                        className="rounded-full px-[1.2cqw] py-[0.35cqw]"
                        style={{ background: `${accent}18`, color: accent }}
                      >
                        {count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {project.layout === 'campaign' && (
        <div className="absolute inset-0 overflow-hidden p-[5.5cqw]">
          <div
            className="absolute -right-[12cqw] -top-[14cqw] size-[52cqw] rounded-full"
            style={{ background: `${accent}22` }}
          />
          <div
            className="absolute -right-[4cqw] top-[4cqw] size-[30cqw] rounded-full border"
            style={{ borderColor: `${foreground}18` }}
          />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between text-[1.75cqw] uppercase tracking-[0.2em] opacity-80">
              <span>Concept campaign</span>
              <span>01 / 03</span>
            </div>
            <div className="mt-[6cqw] grid flex-1 grid-cols-[1.15fr_0.85fr] items-center gap-[3cqw]">
              <div>
                <p className="font-display text-[10.5cqw] leading-[0.86] tracking-[-0.02em]">
                  Quiet
                  <br />
                  <span className="italic" style={{ color: accent }}>
                    rituals.
                  </span>
                </p>
                <p className="mt-[3.5cqw] max-w-[32cqw] text-[2.1cqw] leading-[1.55] opacity-80">
                  A restrained launch system for a skincare range. Soft colour, honest copy, room to breathe.
                </p>
                <div className="mt-[4cqw] flex items-center gap-[1.4cqw]">
                  {[accent, `${foreground}22`, '#c7d5e2'].map((color) => (
                    <span key={color} className="size-[3cqw] rounded-full border" style={{ background: color, borderColor: `${foreground}15` }} />
                  ))}
                  <span className="ml-[1cqw] text-[1.5cqw] uppercase tracking-[0.16em] opacity-75">Palette</span>
                </div>
              </div>
              <div className="relative flex h-full items-center justify-center">
                <div
                  className="relative h-[34cqw] w-[15cqw] rounded-t-[2.2cqw] rounded-b-[0.8cqw] shadow-xl"
                  style={{ background: `linear-gradient(160deg, #f8fafc, ${accent}55)` }}
                >
                  <div
                    className="absolute -top-[3.2cqw] left-1/2 h-[3.4cqw] w-[6cqw] -translate-x-1/2 rounded-t-[0.7cqw]"
                    style={{ background: foreground, opacity: 0.8 }}
                  />
                  <div
                    className="absolute inset-x-[2cqw] top-[13cqw] border-y py-[1.6cqw] text-center"
                    style={{ borderColor: `${foreground}25` }}
                  >
                    <span className="block font-display text-[2.4cqw] leading-none">Ritual</span>
                    <span className="mt-[0.8cqw] block text-[1.1cqw] uppercase tracking-[0.2em] opacity-80">Cleanse</span>
                  </div>
                </div>
                <span className="absolute bottom-[2cqw] right-0 text-[1.3cqw] uppercase tracking-[0.18em] opacity-75">
                  Sample pack
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {project.layout === 'identity' && (
        <div className="absolute inset-0 p-[5.5cqw]">
          <div className="flex items-center justify-between text-[1.7cqw] uppercase tracking-[0.2em] opacity-80">
            <span>Identity concept</span>
            <span>Audio / 2026</span>
          </div>
          <div className="mt-[6cqw] grid grid-cols-[0.85fr_1.15fr] items-center gap-[5cqw]">
            <div
              className="relative flex aspect-square items-center justify-center rounded-[0.6cqw]"
              style={{ background: `${foreground}0d`, border: `1px solid ${foreground}18` }}
            >
              {[0, 1, 2].map((ring) => (
                <span
                  key={ring}
                  className="absolute rounded-full border"
                  style={{
                    width: `${30 + ring * 16}%`,
                    height: `${30 + ring * 16}%`,
                    borderColor: `${accent}${ring === 0 ? 'cc' : '45'}`,
                  }}
                />
              ))}
              <span className="relative font-display text-[7cqw] leading-none" style={{ color: accent }}>
                P
              </span>
            </div>
            <div>
              <p className="text-[1.7cqw] uppercase tracking-[0.22em] opacity-80">Episode 014</p>
              <p className="mt-[2cqw] font-display text-[6.2cqw] leading-[0.95]">
                Conversations
                <br />
                on craft.
              </p>
              <p className="mt-[2.4cqw] max-w-[32cqw] text-[1.9cqw] leading-[1.55] opacity-80">
                Cover art, episode templates and a flexible social system for an interview podcast.
              </p>
              <div className="mt-[3.2cqw] flex items-end gap-[0.8cqw]">
                {waveform.slice(0, 12).map((height, index) => (
                  <span
                    key={index}
                    className="w-[0.8cqw] rounded-full"
                    style={{ height: `${height / 9}cqw`, background: index === 7 ? accent : `${foreground}35` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {project.layout === 'product' && (
        <div className="absolute inset-0 p-[5cqw]">
          <div className="flex items-center justify-between text-[1.8cqw] opacity-80">
            <span className="font-semibold tracking-[-0.02em]">atlas</span>
            <div className="flex items-center gap-[1.2cqw]">
              <span className="size-[1.4cqw] rounded-full border" style={{ borderColor: `${foreground}40` }} />
              <span className="size-[1.4cqw] rounded-full border" style={{ borderColor: `${foreground}40` }} />
              <span className="size-[1.4cqw] rounded-full border" style={{ borderColor: `${foreground}40` }} />
            </div>
          </div>
          <div className="relative mt-[4cqw] flex h-[58cqw] items-center justify-center">
            <div
              className="absolute left-[4cqw] top-[7cqw] h-[38cqw] w-[28cqw] rotate-[-5deg] rounded-[1cqw] opacity-50"
              style={{ background: `${foreground}08`, border: `1px solid ${foreground}12` }}
            />
            <div
              className="absolute right-[4cqw] top-[5cqw] h-[38cqw] w-[28cqw] rotate-[5deg] rounded-[1cqw] opacity-50"
              style={{ background: `${foreground}08`, border: `1px solid ${foreground}12` }}
            />
            <div
              className="relative w-[58%] rounded-[1.1cqw] p-[3.4cqw] shadow-xl"
              style={{ background: '#fff', border: `1px solid ${foreground}12` }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[1.4cqw] font-semibold uppercase tracking-[0.16em]" style={{ color: accent }}>
                  Step 2 of 3
                </span>
                <span className="text-[1.4cqw] opacity-75">Save & exit</span>
              </div>
              <p className="mt-[2.2cqw] font-display text-[4.4cqw] leading-[1.02]">Set up your workspace.</p>
              <p className="mt-[1.4cqw] text-[1.55cqw] leading-[1.5] opacity-80">
                A few details and your first project is ready to go.
              </p>
              <div className="mt-[2.8cqw] space-y-[1.5cqw]">
                {[
                  { label: 'Create account', done: true },
                  { label: 'Name your workspace', done: true },
                  { label: 'Invite your team', done: false },
                ].map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center gap-[1.4cqw] rounded-[0.6cqw] border px-[1.6cqw] py-[1.3cqw]"
                    style={{ borderColor: step.done ? `${accent}55` : `${foreground}12`, background: step.done ? `${accent}0d` : 'transparent' }}
                  >
                    <span
                      className="grid size-[2.2cqw] place-items-center rounded-full text-[1.1cqw]"
                      style={{
                        background: step.done ? accent : 'transparent',
                        color: step.done ? '#fff' : foreground,
                        border: step.done ? 'none' : `1px solid ${foreground}30`,
                      }}
                    >
                      {step.done ? '✓' : ''}
                    </span>
                    <span className="text-[1.6cqw]">{step.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-[2.6cqw] flex items-center justify-between">
                <span className="text-[1.35cqw] opacity-75">You can change this later</span>
                <span
                  className="rounded-full px-[2.2cqw] py-[1.1cqw] text-[1.45cqw] font-semibold"
                  style={{ background: foreground, color: '#fff' }}
                >
                  Continue →
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
