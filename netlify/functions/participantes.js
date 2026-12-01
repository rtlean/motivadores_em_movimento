import { sql, json, UUID, readBody } from '../lib/db.js'
import { TIMES, TEMPOS } from '../../src/logic.js'

function parse(body) {
  const b = body || {}
  const nome = String(b.nome || '').trim()
  const funcao = String(b.funcao || '').trim()
  if (!nome || nome.length > 100) return { error: 'Informe um nome com até 100 caracteres.' }
  if (funcao.length > 100) return { error: 'Função com no máximo 100 caracteres.' }
  if (!TEMPOS.includes(b.tempo)) return { error: 'Tempo de empresa inválido.' }
  if (!TIMES.includes(b.time)) return { error: 'Time inválido.' }
  return { nome, funcao, tempo: b.tempo, time: b.time }
}

export const handler = async event => {
  try {
    const id = event.queryStringParameters?.id
    const method = event.httpMethod
    if (method === 'GET') {
      return json(200, await sql`select id, nome, funcao, tempo, time from participantes order by time, nome`)
    }
    if (method === 'DELETE') {
      if (!UUID.test(id || '')) return json(400, { error: 'ID inválido.' })
      await sql`delete from participantes where id = ${id}`
      return { statusCode: 204, body: '' }
    }
    if (method === 'POST' || method === 'PUT') {
      const body = readBody(event)
      if (body === null) return json(400, { error: 'Corpo da requisição inválido.' })
      const p = parse(body)
      if (p.error) return json(400, { error: p.error })
      if (method === 'POST') {
        const [row] = await sql`insert into participantes (nome, funcao, tempo, time) values (${p.nome}, ${p.funcao}, ${p.tempo}, ${p.time}) returning id, nome, funcao, tempo, time`
        return json(201, row)
      }
      if (!UUID.test(id || '')) return json(400, { error: 'ID inválido.' })
      const [row] = await sql`update participantes set nome = ${p.nome}, funcao = ${p.funcao}, tempo = ${p.tempo}, time = ${p.time} where id = ${id} returning id, nome, funcao, tempo, time`
      return row ? json(200, row) : json(404, { error: 'Participante não encontrado.' })
    }
    return json(405, { error: 'Método não permitido.' })
  } catch (e) {
    if (e.code === '23505') return json(409, { error: 'Já existe um participante com esse nome.' })
    console.error(e)
    return json(500, { error: 'Erro ao acessar o banco de dados.' })
  }
}
