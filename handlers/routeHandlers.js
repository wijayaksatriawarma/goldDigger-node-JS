import { sendResponse } from "../utils/sendResponse.js";
import { goldPrices  } from "../data/data.js";
import { addNewPurchaseHistory } from "../utils/addNewPurchaseHistory.js";
import { parseJSONBody } from "../utils/parseJSONBody.js";

export async function handelGet(res){
    res.statusCode = 200

    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")

    setInterval(() => {
    let randomIndex = Math.floor(Math.random() * goldPrices.length)

    res.write(
      `data: ${JSON.stringify({
        event: 'goldPrice-update',
        price: goldPrices[randomIndex]
      })}\n\n`
    )

  }, 2000)
}

export async function handlePost(req, res) {

  try {
    const parsedBody = await parseJSONBody(req)
    await addNewPurchaseHistory(parsedBody)
    // sightingEvents.emit('sighting-added', sanitizedBody)
    sendResponse(res, 201, 'application/json', JSON.stringify(parsedBody))
  } catch (err) {
    sendResponse(res, 400, 'application/json', JSON.stringify({ error: err }))
  } 

}