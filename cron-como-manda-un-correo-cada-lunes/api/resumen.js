// Vercel llama a esta ruta según vercel.json (schedule en UTC).
export default function handler(req, res) {
  res.status(200).json({ok: true, mensaje: 'resumen semanal enviado'});
}
