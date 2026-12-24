(() => {
  if(new URL('./',location.href).pathname.endsWith('/src/rack/'))document.getElementById('otherTools').hidden=false
  const install = document.getElementById('install')
  const help = document.getElementById('installHelp')
  const text = document.getElementById('installText')
  const next = document.getElementById('installNow')
  const standalone = matchMedia('(display-mode: standalone)')
  let promptEvent = null
  let installed = standalone.matches || !!navigator.standalone
  const hint = /iP(hone|ad)/.test(navigator.userAgent)
    ? 'Safari에서 공유 버튼을 누른 뒤 ‘홈 화면에 추가’를 선택하세요.'
    : 'Chrome에서 이 화면을 한 번 누르고 30초 정도 사용한 뒤, 오른쪽 위 ⋮ 메뉴에서 ‘앱 설치’ 또는 ‘홈 화면에 추가 → 설치’를 선택하세요. 설치가 비활성화돼 있으면 일반 탭에서 새로고침해 주세요.'
  function update() {
    install.hidden = installed || standalone.matches
    if (install.hidden && help.open) help.close()
    next.hidden = !promptEvent
    text.textContent = promptEvent ? '홈 화면에 추가하고 독립된 앱 창으로 열 수 있습니다.' : hint
  }
  window.addEventListener('beforeinstallprompt',event => {
    event.preventDefault()
    promptEvent = event
    update()
  })
  window.addEventListener('appinstalled',() => {
    installed = true
    promptEvent = null
    update()
  })
  standalone.addEventListener('change',update)
  async function requestInstall(){
    if (!promptEvent) {
      if (!help.open) help.showModal()
      return
    }
    if (help.open) help.close()
    const event = promptEvent
    promptEvent = null
    try {
      await event.prompt()
      if ((await event.userChoice).outcome==='accepted') installed=true
    } catch {
      if (!installed) help.showModal()
    } finally { update() }
  }
  install.onclick = next.onclick = requestInstall
  update()
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
      .catch(()=>{ text.textContent='앱 설치 준비를 마치지 못했습니다. 네트워크 연결을 확인하고 새로고침하세요.' })
  }
})()
