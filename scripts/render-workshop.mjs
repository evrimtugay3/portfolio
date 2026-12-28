import { mkdir } from 'node:fs/promises'
import { printed, register } from '../src/examples/portal-and-report.ts'

// Render the two fixtures with identical typography and a deliberate page break.
export async function renderWorkshop(browser, locale) {
  const en = locale === 'en'
  const title = en ? 'Workshop attendance' : 'Atölye katılım raporu'
  const label = en ? 'Synthetic example' : 'Kurgusal örnek'
  const sessions = { A: 'Güneş', B: 'Ağaç', C: 'Işık' }
  const pages = [register, printed].map((rows, i) => {
    const heading = (
      en ? ['Reference register', 'Candidate report'] : ['Kaynak liste', 'Kontrol edilecek rapor']
    )[i]
    const count = rows.reduce((sum, row) => sum + row.count, 0)
    return `<section><header><span>${label} / ${title}</span><b>0${i + 1} / 02</b></header>
    <h1>${heading}</h1>
    <table><thead><tr><th>ID</th><th>${en ? 'Session' : 'Oturum'}</th><th>${en ? 'Attendees' : 'Katılımcı'}</th></tr></thead>
    <tbody>${rows.map(({ id, count }) => `<tr><td>${id}</td><td lang="tr">${sessions[id]}</td><td>${count}</td></tr>`).join('')}</tbody>
    <tfoot><tr><th colspan="2">${en ? 'Total' : 'Toplam'}</th><th>${count}</th></tr></tfoot></table>
    <footer>${en ? 'Compare the final row on both pages. Which session is missing?' : 'İki sayfanın son satırını karşılaştırın. Hangi oturum eksik?'}</footer></section>`
  })
  await mkdir('public/examples', { recursive: true })
  const page = await browser.newPage()
  try {
    await page.setContent(`<!doctype html><html lang="${locale}"><meta charset="utf-8"><title>${title}</title>
      <style>
      @page{size:A5 landscape;margin:14mm 17mm}
      body{margin:0;font:14pt Arial,sans-serif;color:#10182c}
      section+section{break-before:page}
      h1{font-size:25pt;margin:24px 0}
      header{display:flex;justify-content:space-between;color:#1649c3;font-weight:bold;font-size:12pt}
      table{border-collapse:collapse;width:100%;text-align:left}
      th,td{padding:11px 15px;border-bottom:1px solid #cdd8ee}
      th:last-child,td:last-child{text-align:right}
      thead{background:#eff3fd;color:#173886}
      tfoot{color:#00685e}
      footer{margin-top:25px;font-size:12pt;color:#425372}
      </style><body>${pages.join('')}</body></html>`)
    await page.pdf({
      path: `public/examples/workshop-${locale}.pdf`,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    })
  } finally {
    await page.close()
  }
}
