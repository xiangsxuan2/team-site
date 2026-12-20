// 按北京时间排期。展示时间不受访客的系统时区影响。
export const eventYear = 2026
const eventDay = '12.28'
const startHour = 10
export const duration = 26
const pad = (n: number) => String(n).padStart(2, '0')

function localTime(hours: number) {
  const [month, day] = eventDay.split('.').map(Number)
  const date = new Date(Date.UTC(eventYear, month - 1, day, startHour + hours))
  return `${pad(date.getUTCMonth() + 1)}.${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:00`
}

export const eventWindow = `${eventYear}.${localTime(0)} — ${localTime(duration)}`
export const hackathon = {
  title: '报名之后，我们决定先动手做点什么。',
  intro: '有了 AI 的帮助，两个人在有限的时间里能把想法做到什么程度？从 12 月 12 日起，我们动手做了些尝试。这次来黑客松，想看看大家都在做什么，也想认识有趣的伙伴，交流切磋。',
  preparation: [
    { date: '12.12', title: '开始动手', note: '启动赛前准备' },
    { date: '12.20', title: '阶段成果', note: '整理作品与演示' },
    { date: eventDay, title: '现场挑战', note: '10:00 开赛', upcoming: true },
  ],
  plan: '先找到一个值得解决的问题，把最重要的体验做完整。为验证、调整和现场演示留出时间。',
  milestones: [
    { hours: 4, goal: '明确用户、问题与最小交付范围' },
    { hours: 10, goal: '完成核心功能' },
    { hours: 14, goal: '跑通可演示的 MVP' },
    { hours: 23, goal: '完善体验，停止新增功能' },
    { hours: duration, goal: '完成作品提交' },
  ].map(({ hours, goal }) => ({ elapsed: pad(hours) + 'H', at: localTime(hours), goal })),
}
