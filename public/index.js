const eventSource = new EventSource("/api") 

const priceDisplay = document.getElementById("price-display")
const dialogModal = document.querySelector('dialog')
const connectionStatus = document.getElementById("connection-status")
const okBtn = document.querySelector('#close-modal-btn')
const form = document.getElementById('form')
let currentPrice

// Handle live price updates 
eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data)
  const price = data.price
  priceDisplay.textContent = price
  currentPrice = data.price
  connectionStatus.textContent = "Live Price 🟢"
}

// Handle connection loss
eventSource.onerror = () => {
  console.log("Connection lost. Attempting to reconnect...")
}

// Handle Invest Amount form
form.addEventListener('submit', async (event) => {
    event.preventDefault()

    const investAmount = document.getElementById("investment-amount").value
    const investSummary = document.getElementById('investment-summary')

    if (!investAmount) {
        return
    }
    
    const time = new Date().toISOString()
    const goldSold = (investAmount/currentPrice).toFixed(4)
    const formData = {
        timeStamp: time,
        amount: investAmount,
        price: currentPrice,
        goldSold: goldSold
    }
    const response = await fetch('/api', {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify(formData)
    })
    const data = await response.json()
    console.log(data)
    
    investSummary.textContent = `You just bought ${goldSold} ounces (ozt) for £${investAmount}.You will receive documentation shortly.`

    dialogModal.showModal()

    
    
    
})

okBtn.addEventListener('click', () => {
    dialogModal.close()
    form.reset()
})