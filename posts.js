const posts = [
  {
    slug: 'diversified-portfolio',
    title: 'How to Build a Low-Cost Diversified Portfolio',
    date: '2026-03-02',
    readTime: '6 min read',
    excerpt: 'Step-by-step plan for investors of every level — ETFs, rebalancing, tax efficiency.',
    content: `<p>Investing doesn’t have to be complicated. Focus on low-cost funds, automatic rebalancing, and tax-efficient accounts to build a diversified portfolio.</p><h3>Step 1: Choose broad-market ETFs</h3><p>Examples include S&amp;P 500, total stock market, and an international developed markets ETF.</p>`
  },
  {
    slug: 'simple-budget',
    title: 'The Simple Budget That Actually Works',
    date: '2026-02-20',
    readTime: '4 min read',
    excerpt: 'A minimalist budgeting approach that keeps your goals in focus without spreadsheets.',
    content: `<p>Start with 3 buckets: Essentials, Savings &amp; Goals, and Flexible Spending. Automate your savings.</p>`
  },
  {
    slug: 'crypto-traps',
    title: 'Crypto: Avoiding Common Behavioral Traps',
    date: '2026-01-18',
    readTime: '7 min read',
    excerpt: 'How to evaluate risk and set guardrails for volatile investments.',
    content: `<p>Set position limits, avoid leverage, and treat crypto as a high-risk allocation only after core portfolio is in place.</p>`
  }
]

export function getAllPosts(){
  return posts
}

export function getPostBySlug(slug){
  return posts.find(p=>p.slug === slug) || null
}
