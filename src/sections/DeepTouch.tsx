import { ScanText, PenLine } from 'lucide-react'
import { Findings, ProjectIntro } from '@/components/ProjectDetails'
import { ProjectCover } from '@/components/ProjectCover'
import { deepTouch, quality } from '@/data/projects'

export function DeepTouch() {
  return (
    <article id={deepTouch.id} className="case-study" tabIndex={-1}>
      <ProjectIntro project={deepTouch} scale={quality.scale} />
      <div className="review">
        <figure>
          <ProjectCover src={deepTouch.cover} alt={deepTouch.coverAlt} monogram={deepTouch.monogram} className="review-photo" />
          <figcaption>用户端 · 选择话题，独自探索或邀请对方互答</figcaption>
        </figure>
        <div className="review-text">
          <h4>{quality.question}</h4>
          <p>{quality.challenge}</p>
          <div className="proof">
            <h5>多文案联合审查<span>说明性示例</span></h5>
            <dl>
              {quality.example.map(({ label, text }) => (
                <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
              ))}
            </dl>
            <p><b><ScanText size={16} />AI 提示</b>{quality.finding}</p>
            <p><b><PenLine size={16} />人工改写</b>{quality.revision}</p>
          </div>
        </div>
      </div>
      <Findings items={quality.tools} />
    </article>
  )
}
