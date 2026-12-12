/**
 * 资源路径：public/ 下的文件必须带上 BASE_URL，
 * 否则部署到 GitHub Pages 子路径（/repo/）时图片会 404。
 */
export function asset(path: string) {
  const base = import.meta.env.BASE_URL
  return `${base}${path.replace(/^\/+/, '')}`
}
