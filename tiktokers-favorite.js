export default function Home() {
  const tiktokersFavorit = [
    "Jaden (@jaden bahtera)",
    "aya (@ayaa)",
    "putri (@putri)"
  ]

  return (
    <div>
      <h1>TikTokers Favorit Saya</h1>
      <ul>
        {tiktokersFavorit.map((tiktoker, index) => (
          <li key={index}>{tiktoker}</li>
        ))}
      </ul>
    </div>
  )
}