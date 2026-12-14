import blogs from '../../data/blogs'

const entries = (globalThis.fullstackNextjsBlogs ??= [...blogs])

export function getBlogs() {
  return entries
}

export function addBlog(title, author, url) {
  const id = entries.reduce((max, blog) => Math.max(max, blog.id), 0) + 1
  entries.push({ id, title, author, url, likes: 0 })
}

export function getBlogById(id) {
  return entries.find((blog) => blog.id === id)
}

export function incrementBlogLikes(id) {
  const blog = getBlogById(id)
  if (!blog) return false

  blog.likes += 1
  return true
}
