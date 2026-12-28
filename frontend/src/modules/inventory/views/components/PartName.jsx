import { Aperture, Cable, Camera, Cpu, Lightbulb, Magnet, Monitor, Package, ScanEye } from 'lucide-react'

// First match wins, so "Vision Camera Sensor" is a sensor, not a camera.
const PART_ICONS = [
  { pattern: /sensor/i, Icon: ScanEye, tone: 'bg-emerald-50 text-emerald-700' },
  { pattern: /lens/i, Icon: Aperture, tone: 'bg-violet-50 text-violet-700' },
  { pattern: /light|\bled\b/i, Icon: Lightbulb, tone: 'bg-amber-50 text-amber-700' },
  { pattern: /cable|wire|port/i, Icon: Cable, tone: 'bg-rose-50 text-rose-700' },
  { pattern: /display|screen|monitor/i, Icon: Monitor, tone: 'bg-sky-50 text-sky-700' },
  { pattern: /controller|i\/o|\bplc\b/i, Icon: Cpu, tone: 'bg-orange-50 text-orange-700' },
  { pattern: /magnet|stand|mount/i, Icon: Magnet, tone: 'bg-red-50 text-red-700' },
  { pattern: /camera/i, Icon: Camera, tone: 'bg-brand-50 text-brand-700' },
]
const DEFAULT_PART = { Icon: Package, tone: 'bg-gray-100 text-gray-600' }

function PartName({ name = '' }) {
  const { Icon, tone } = PART_ICONS.find(({ pattern }) => pattern.test(name)) ?? DEFAULT_PART
  return (
    <span className="flex min-w-0 items-center gap-3">
      <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg md:size-9 ${tone}`}>
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="min-w-0 font-semibold text-gray-900 max-md:break-words md:truncate" title={name}>
        {name}
      </span>
    </span>
  )
}

export default PartName
