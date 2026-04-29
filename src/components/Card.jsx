export default function Card({ title, text }) {
  return (
    <div class="card">
      <h3>{title}</h3>
      <p>{text}</p>
      <button class="btn">Leggi post</button>
    </div>
  );
}
