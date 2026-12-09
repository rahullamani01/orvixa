// The old Labs URL now leads to the public capabilities section.
import assert from 'node:assert/strict'
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const base=process.env.LABS_URL || 'http://127.0.0.1:5174/'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try {
  const page=await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:2})
  const errors=[]
  page.on('pageerror',error=>errors.push(String(error)))
  page.on('console',msg=>{if(msg.type()==='error') errors.push(msg.text())})
  page.on('request',request=>assert.equal(new URL(request.url()).origin,new URL(base).origin))
  await page.addInitScript(()=>{
    const original=WebGL2RenderingContext.prototype.drawArrays
    window.capDraws=0
    WebGL2RenderingContext.prototype.drawArrays=function(...args){window.capDraws++;return original.apply(this,args)}
  })
  const stage=page.locator('.capability-stage')
  const ready=stage.locator('.ready')
  for(const path of ['/labs?concept=creative','/labs?study=loom','/labs/old','/skills']) {
    await page.goto(`${base}#${path}`)
    await page.waitForURL('**/#/#capabilities')
    await stage.scrollIntoViewIfNeeded()
    await ready.waitFor()
  }
  const rows=page.locator('.capability-row')
  await rows.nth(1).focus(); await page.keyboard.press('Space')
  assert.equal(await rows.nth(1).getAttribute('aria-pressed'),'true')
  await rows.nth(2).focus(); await page.keyboard.press('Enter')
  for(const index of [3,4,5,0,1,2]) await rows.nth(index).click()
  await ready.waitFor(); await page.waitForTimeout(400)
  const idle=await stage.screenshot()
  await stage.hover(); await page.waitForTimeout(500)
  assert(!idle.equals(await stage.screenshot()),'Pointer reveals color')
  await page.mouse.move(1,1); await page.waitForTimeout(4000)
  const count=await page.evaluate(()=>window.capDraws)
  await page.waitForTimeout(350)
  assert.equal(await page.evaluate(()=>window.capDraws),count,'Renderer sleeps after trail decay')
  await page.setViewportSize({width:1024,height:900})
  await stage.scrollIntoViewIfNeeded(); await ready.waitFor()
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  await stage.locator('canvas').evaluate(canvas=>canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext())
  await ready.waitFor({state:'detached'})
  assert(await stage.locator('img').isVisible())
  await rows.nth(1).click(); await ready.waitFor()
  await page.emulateMedia({reducedMotion:'reduce'}); await ready.waitFor({state:'detached'})
  await page.emulateMedia({reducedMotion:'no-preference'}); await ready.waitFor()
  await page.evaluate(()=>window.scrollTo(0,0));await ready.waitFor({state:'detached'})
  await stage.scrollIntoViewIfNeeded();await ready.waitFor()
  await page.locator('#capabilities figure a').click()
  assert.equal(await page.getByLabel('Project type').inputValue(),'Portfolio')
  await page.getByLabel('Your name').fill('QA fixture')
  await page.getByLabel('Budget').selectOption('Not sure')
  await page.locator('header .desktop').getByText('Capabilities').click()
  await page.locator('#capabilities figure a').click()
  assert.equal(await page.getByLabel('Your name').inputValue(),'QA fixture')
  assert.equal(await page.getByLabel('Project type').inputValue(),'Portfolio')
  assert.equal(await page.getByLabel('Budget').inputValue(),'Not sure')
  for(const width of [390,320]) {
    const mobile=await browser.newPage({viewport:{width,height:844},hasTouch:true,isMobile:true})
    await mobile.goto(base);await mobile.getByRole('button',{name:/Menu/}).click()
    await mobile.locator('dialog').getByText('Capabilities').click()
    await mobile.locator('.capability-row').last().click();await mobile.locator('.capability-stage').scrollIntoViewIfNeeded()
    assert.equal(await mobile.locator('.capability-stage canvas').count(),0)
    assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
    if(process.env.LABS_SHOTS && width===390) await mobile.locator('#capabilities').screenshot({path:`${process.env.LABS_SHOTS}/capabilities-after-390.png`})
    await mobile.locator('#capabilities figure a').click()
    assert.equal(await mobile.getByLabel('Project type').inputValue(),'Something else')
    await mobile.close()
  }
  assert.deepEqual(errors,[])
  console.log('Capabilities navigation, shader, fallback, responsive and intake checks passed.')
} finally {await browser.close()}
