// 两个互相垂直的环。将截面朝向观察者的半圆投影为弧，连接相邻弧并按深度绘制。
// 直接画一叠椭圆会在侧视处露出后面的环，且近乎垂直的截面会丢失线宽。
const { sin, cos, PI } = Math
const turn = PI / 4
const tilt = -0.59
const radius = 145
const tube = 53
const count = 122

function project(x: number, y: number, z: number) {
  const depth = -x * sin(turn) + z * cos(turn)
  return [
    x * cos(turn) + z * sin(turn),
    y * cos(tilt) - depth * sin(tilt),
    y * sin(tilt) + depth * cos(tilt),
  ]
}

function ring(side: number) {
  const normal = side < 0 ? project(0, 0, 1) : project(0, 1, 0)
  const origin = project(side * 81, 0, 0)
  const arcs = Array.from({ length: count }, (_, i) => {
    const a = 2 * PI * i / count
    const axis = side < 0 ? project(cos(a), sin(a), 0) : project(cos(a), 0, sin(a))
    const center = axis.map((v, j) => v * radius + origin[j])
    const front = Math.atan2(normal[2], axis[2])
    function point(angle: number) {
      const pos = (j: number) => center[j] + tube * (cos(angle) * axis[j] + sin(angle) * normal[j])
      return pos(0).toFixed(2) + ',' + pos(1).toFixed(2)
    }
    const start = point(front - PI / 2)
    const end = point(front + PI / 2)
    const minor = tube * (axis[0] * normal[1] - axis[1] * normal[0])
    const angle = Math.atan2(
      axis[1] * sin(front) - normal[1] * cos(front),
      axis[0] * sin(front) - normal[0] * cos(front),
    ) * 180 / PI
    const arc = `A${tube} ${Math.abs(minor).toFixed(3)} ${angle.toFixed(3)} 0 `
    const sweep = minor > 0 ? 1 : 0
    return { depth: center[2], curve: start + arc + sweep + ' ' + end, reverse: end + arc + (1 - sweep) + ' ' + start }
  })
  return arcs.map(({ depth, curve }, i) => {
    const next = arcs[(i + 1) % arcs.length]
    return {
      depth: (depth + next.depth) / 2,
      surface: 'M' + curve + 'L' + next.reverse + 'Z',
      edge: 'M' + curve + 'M' + next.curve,
      color: side < 0 ? 'currentColor' : 'var(--signal)',
    }
  })
}

const slices = [...ring(-1), ...ring(1)].sort((a, b) => a.depth - b.depth)

export function LinkedRings() {
  return (
    <svg aria-hidden="true" viewBox="-245 -225 490 450" className="linked-rings">
      <g transform="rotate(-28)" strokeLinecap="round">
        {slices.map(({ surface, edge, color }) => (
          <g key={surface}>
            <path d={surface} fill="var(--background)" stroke="var(--background)" strokeWidth=".6" />
            <path d={edge} fill="none" stroke={color} strokeWidth="1.55" />
          </g>
        ))}
      </g>
    </svg>
  )
}
