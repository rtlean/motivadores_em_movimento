import { sql, json, UUID, readBody } from '../lib/db.js'
import { isPermutation, validImp, validFel } from '../../src/logic.js'

export const handler = async event => {
  try {
    if (event.httpMethod === 'GET') {
      return json(200, await sql`select participante_id, ordem, imp, fel, mudanca, updated_at from resultados`)
    }
    if (event.httpMethod === 'PUT') {
      const b = readBody(event)
      if (b === null) return json(400, { error: 'Corpo da requisição inválido.' })
      const mudanca = String(b.mudanca || '').trim()
      if (!UUID.test(b.participante_id || '')) return json(400, { error: 'Participante inválido.' })
      if (!isPermutation(b.ordem)) return json(400, { error: 'Ordem dos motivadores inválida.' })
      if (!validImp(b.imp)) return json(400, { error: 'Impactos inválidos.' })
      if (!validFel(b.fel)) return json(400, { error: 'Notas do Radar da Felicidade inválidas.' })
      if (mudanca.length > 200) return json(400, { error: 'Mudança com no máximo 200 caracteres.' })
      const [row] = await sql`
        insert into resultados (participante_id, ordem, imp, fel, mudanca, updated_at)
        values (${b.participante_id}, ${JSON.stringify(b.ordem)}::jsonb, ${JSON.stringify(b.imp)}::jsonb, ${JSON.stringify(b.fel)}::jsonb, ${mudanca}, now())
        on conflict (participante_id) do update
          set ordem = excluded.ordem, imp = excluded.imp, fel = excluded.fel, mudanca = excluded.mudanca, updated_at = now()
        returning participante_id, ordem, imp, fel, mudanca, updated_at`
      return json(200, row)
    }
    return json(405, { error: 'Método não permitido.' })
  } catch (e) {
    if (e.code === '23503') return json(404, { error: 'Participante não encontrado.' })
    console.error(e)
    return json(500, { error: 'Erro ao acessar o banco de dados.' })
  }
}
