import Head from 'next/head'
import MarketSnapshot from '../components/MarketSnapshot'
import { getAllPosts } from '../lib/posts'
import Link from 'next/link'

export default function Home({ marketData, posts }){
  return (
    <>
      <Head>
        <title>FinSight — Smart Finance Blog</title>
      </Head>
      <main className="page container">
        <header className="top">
          <h1>FinSight</h1>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/">Posts</Link>
            <Link href="#">Tools</Link>
          </nav>
        </header>

        <section className="hero">
          <div>
            <h2>Make smarter money moves — clear, actionable insights</h2>
            <p className="lead">Daily articles and practical tools to grow and protect your finances.</p>
          </div>
          <aside>
            <MarketSnapshot data={marketData} />
          </aside>
        </section>

        <section className="posts">
          <h3>Latest Posts</h3>
          <div className="posts-grid">
            {posts.map(p => (
              <article key={p.slug} className="card">
                <h4>{p.title}</h4>
                <p>{p.excerpt}</p>
                <Link href={`/posts/${p.slug}`} className="btn">Read</Link>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

export async function getServerSideProps(){
  // Try to fetch market data using environment variable; fall back to static data.
  const API_KEY = process.env.FMP_API_KEY || process.env.FINNHUB_API_KEY || ''
  let marketData = null
  try{
    if(API_KEY){
      // Example: Financial Modeling Prep (FMP) or other provider (user must set API key)
      const res = await fetch('https://financialmodelingprep.com/api/v3/quotes/index?apikey=' + API_KEY)
      marketData = await res.json()
    }
  }catch(e){
    marketData = null
  }
  if(!marketData){
    marketData = [
      {symbol:'S&P 500',price:'4,350',change:'+0.84%'},
      {symbol:'NASDAQ',price:'13,200',change:'+1.21%'},
      {symbol:'DOW',price:'34,200',change:'-0.12%'},
    ]
  }

  const posts = getAllPosts()
  return { props: { marketData, posts } }
}
