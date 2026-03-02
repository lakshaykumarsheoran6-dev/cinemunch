export default function MarketSnapshot({ data }){
  return (
    <div className="card market">
      <h4>Market Snapshot</h4>
      <ul>
        {data.slice(0,4).map((m, i)=> (
          <li key={i} className="market-row">
            <span className="sym">{m.symbol}</span>
            <span className="chg">{m.change || m.price}</span>
          </li>
        ))}
      </ul>
      <div className="muted">Updated: demo data</div>
    </div>
  )
}
