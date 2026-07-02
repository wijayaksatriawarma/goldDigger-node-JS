import path from 'node:path'
import fs from 'node:fs/promises'

export async function addNewPurchaseHistory(newPurchase) {

  try { 
    const pathJSON = path.join('data', 'purchaseHistory.txt')
    
    const line = `${newPurchase.timeStamp}, amount paid: £${newPurchase.amount}, price per Oz: £${newPurchase.price}, gold sold: ${newPurchase.goldSold} Oz\n`

    await fs.appendFile(
      pathJSON,
      line,
      'utf8'
    )

  } catch (err) {
    throw new Error(err)
  }

}
