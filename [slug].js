import { getAllPosts, getPostBySlug } from '../../lib/posts'
import Head from 'next/head'

export default function Post({ post }){
  if(!post) return <div className="container">Post not found</div>
  return (
    <div className="container page">
      <Head><title>{post.title} — FinSight</title></Head>
      <article className="post card">
        <h1>{post.title}</h1>
        <p className="meta">{post.date} • {post.readTime}</p>
        <div className="content" dangerouslySetInnerHTML={{__html: post.content}} />
      </article>
    </div>
  )
}

export async function getStaticPaths(){
  const posts = getAllPosts()
  return { paths: posts.map(p=>({params:{slug:p.slug}})), fallback:false }
}

export async function getStaticProps({params}){
  const post = getPostBySlug(params.slug)
  return { props: { post } }
}
