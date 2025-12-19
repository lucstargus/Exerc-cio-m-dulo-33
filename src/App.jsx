// Adicione apenas os data-testid nos elementos

<input
  data-testid="input-comentario"
  value={comentario}
  onChange={(e) => setComentario(e.target.value)}
/>

<button
  data-testid="botao-comentar"
  onClick={adicionarComentario}
>
  Comentar
</button>
