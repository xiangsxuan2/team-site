import { useRef, useState } from 'react'
import { ArrowRight, ChevronRight, Eye, Network, Play } from 'lucide-react'
import { Findings, ProjectIntro } from '@/components/ProjectDetails'
import { ProjectCover } from '@/components/ProjectCover'
import { employees, tradeCase, tradeProject } from '@/data/trade'
import { asset } from '@/lib/asset'
import type { TradeEmployee } from '@/types'

function EmployeeDemo({ employee }: { employee: TradeEmployee }) {
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const cover = 'case/' + employee.media + '.webp'

  function play() {
    const player = video.current
    if (!player) return
    setStarted(true)
    player.play().catch(() => {
      if (player === video.current) setFailed(true)
    })
    requestAnimationFrame(() => video.current?.focus({ preventScroll: true }))
  }

  return (
    <figure id="workstation">
      <div className="player">
        {(!started || failed) && (
          <ProjectCover src={cover} alt={employee.coverAlt} monogram="FT" className="size-full rounded-none" tone="ink" />
        )}
        {!failed && (
          <video
            ref={video}
            controls={started}
            hidden={!started}
            playsInline
            preload="none"
            aria-label={employee.name + '工作台演示'}
            poster={asset(cover)}
            src={asset('case/' + employee.media + '.mp4')}
            onError={() => setFailed(true)}
          />
        )}
        {!started && !failed && (
          <button type="button" onClick={play} aria-label={'播放' + employee.name + '演示 ' + employee.duration}>
            <span><Play size={16} fill="currentColor" />播放演示 {employee.duration}</span>
          </button>
        )}
      </div>
      <figcaption aria-live="polite">
        <b>{employee.name}工作台</b><span>{employee.output}</span>
        <small>示例数据 · {employee.duration}</small>
      </figcaption>
      {failed && <p role="status">视频暂时无法播放，请到<a className="underline" href={tradeProject.links[0].href} target="_blank" rel="noreferrer">产品官网</a>查看演示。</p>}
    </figure>
  )
}

function Workstations() {
  const [selected, setSelected] = useState(employees.find(e => e.id === 'customer-service') ?? employees[0])
  const demo = useRef<HTMLDivElement>(null)
  function choose(employee: TradeEmployee) {
    if (selected === employee) return
    demo.current?.querySelector('video')?.pause()
    setSelected(employee)
  }

  return (
    <div className="workstations" ref={demo}>
      <div className="roster" role="group" aria-label="选择 AI 员工工作台">
        {employees.map(employee => (
          <button key={employee.id} type="button" aria-pressed={selected === employee}
                  aria-controls="workstation" onClick={() => choose(employee)}>
            <b>{employee.name}</b>
            <span>{employee.task}<small>{employee.output}</small></span>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
      <EmployeeDemo key={selected.id} employee={selected} />
    </div>
  )
}

export function CaseStudy() {
  return (
    <article id={tradeProject.id} className="case-study" tabIndex={-1}>
      <ProjectIntro project={tradeProject} scale={tradeCase.scale} />
      <Workstations />
      <div className="trade-process">
        <div>
          <h4><Eye />「眼睛」如何读取业务信息？</h4>
          <p>{tradeCase.eyes}</p>
          <p className="diagram-label">客服流程示意</p>
          <ol className="flow">
            {tradeCase.steps.map((text, i) => <li key={text}>{i > 0 && <ArrowRight size={16} />}{text}</li>)}
          </ol>
          <p><b>常规咨询</b>{tradeCase.routine}</p>
          <p><b>高风险投诉</b>{tradeCase.urgent}</p>
          <p className="scope">{tradeCase.permission}</p>
        </div>
        <div>
          <h4><Network />多员工协作<span className="status">开发中</span></h4>
          <p>{tradeCase.collaboration}</p>
          <p className="diagram-label">协作设想</p>
          <ol className="flow">
            {tradeCase.scenario.map((text, i) => <li key={text}>{i > 0 && <ArrowRight size={16} />}{text}</li>)}
          </ol>
        </div>
      </div>
      <Findings items={tradeCase.principles} />
    </article>
  )
}
