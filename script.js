(function(){
  const previousOperandText = document.getElementById('previous-operand')
  const currentOperandText = document.getElementById('current-operand')
  const numberButtons = Array.from(document.querySelectorAll('[data-number]'))
  const operationButtons = Array.from(document.querySelectorAll('[data-operation]'))
  const actionButtons = Array.from(document.querySelectorAll('[data-action]'))

  let current = ''
  let previous = ''
  let operation = undefined

  function updateDisplay(){
    currentOperandText.textContent = current === '' ? '0' : formatNumber(current)
    previousOperandText.textContent = previous === '' ? '' : `${formatNumber(previous)} ${operation || ''}`
  }

  function appendNumber(num){
    if(num === '.' && current.includes('.')) return
    if(num === '.' && current === '') current = '0.'
    else current = current.toString() + num.toString()
    updateDisplay()
  }

  function chooseOperation(op){
    if(current === '' && previous === '') return
    if(current === '' && previous !== ''){ operation = op; updateDisplay(); return }
    if(previous !== ''){
      compute()
    }
    operation = op
    previous = current
    current = ''
    updateDisplay()
  }

  function compute(){
    const prev = parseFloat(previous)
    const curr = parseFloat(current)
    if(isNaN(prev) || isNaN(curr)) return
    let result
    switch(operation){
      case '+': result = prev + curr; break
      case '-': result = prev - curr; break
      case '*': result = prev * curr; break
      case '/': result = curr === 0 ? 'Error' : prev / curr; break
      default: return
    }
    current = String(result)
    operation = undefined
    previous = ''
    updateDisplay()
  }

  function clearAll(){ current = ''; previous = ''; operation = undefined; updateDisplay() }
  function deleteLast(){ if(current !== '') current = current.slice(0,-1); updateDisplay() }
  function percent(){ if(current === '') return; const val = parseFloat(current); current = String(val/100); updateDisplay() }

  function formatNumber(number){
    if(number === 'Error') return 'Error'
    const [intPart, decPart] = number.toString().split('.')
    const intDisplay = Number(intPart).toLocaleString(undefined,{maximumFractionDigits:0})
    return decPart != null ? `${intDisplay}.${decPart}` : intDisplay
  }

  numberButtons.forEach(btn => btn.addEventListener('click', ()=> appendNumber(btn.textContent)))
  operationButtons.forEach(btn => btn.addEventListener('click', ()=> chooseOperation(btn.dataset.operation)))
  actionButtons.forEach(btn => {
    const act = btn.dataset.action
    btn.addEventListener('click', ()=>{
      if(act === 'clear') clearAll()
      if(act === 'delete') deleteLast()
      if(act === 'percent') percent()
      if(act === 'equals') compute()
    })
  })

  // Keyboard support
  window.addEventListener('keydown', (e)=>{
    if((/^[0-9]$/).test(e.key)) appendNumber(e.key)
    if(e.key === '.') appendNumber('.')
    if(e.key === 'Backspace') deleteLast()
    if(e.key === 'Delete') clearAll()
    if(e.key === 'Enter' || e.key === '=') { e.preventDefault(); compute() }
    if(e.key === '%') percent()
    if(['+','-','*','/'].includes(e.key)) chooseOperation(e.key)
  })

  // initialize
  updateDisplay()
})();