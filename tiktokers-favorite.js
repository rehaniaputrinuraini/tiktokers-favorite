export default function Home() {
  const tiktokersFavorit = [
    "Khadija Mbowe (@khadijambowe)",
    "Zach King (@zachking)",
    "Bella Poarch (@bellapoarch)"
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