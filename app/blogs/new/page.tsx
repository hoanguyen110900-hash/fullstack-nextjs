import { createBlog } from '../../actions/blogs'

const NewBlog = () => {
  return (
    <main className='blog-create'>
      <h1>Create a new blog</h1>
      <form className='blog-form' action={createBlog}>
        <div>
          <label>
            Title
            <input type='text' name='title' required />
          </label>
        </div>
        <div>
          <label>
            Author
            <input type='text' name='author' required />
          </label>
        </div>
        <div>
          <label>
            URL
            <input type='url' name='url' />
          </label>
        </div>
        <button type='submit'>Create</button>
      </form>
    </main>
  )
}

export default NewBlog
