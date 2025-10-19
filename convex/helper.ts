"use node"

import { action } from "./_generated/server"
import { v } from "convex/values"
import jwksClient from "jwks-rsa"
import jwt from "jsonwebtoken"

export const validateRequest = action({
  args: { request: v.any() },
  handler: async (ctx, { request }) => {
    // public JSON web keys file
    const client = jwksClient({
      jwksUri: `${process.env.VITE_KINDE_DOMAIN}/.well-known/jwks.json`,
    })
    try {
      // Get the token from the request
      const token = await request.text()

      // Decode the token
      const { header } = jwt.decode(token, { complete: true })
      const { kid } = header

      // Verify the token
      const key = await client.getSigningKey(kid)
      const signingKey = key.getPublicKey()
      const event = await jwt.verify(token, signingKey)

      return { type: event.type, data: event.data } // Assuming payload contains an eventType to switch on
    } catch (error) {
      return null
    }
  },
})

// Function to validate and decode JWT from the incoming request
async function validateRequest2(request) {
  try {
    // Get the token from the request
    const token = await request.text()

    // Decode the token
    const { header } = jwt.decode(token, { complete: true })
    const { kid } = header

    // Verify the token
    const key = await client.getSigningKey(kid)
    const signingKey = key.getPublicKey()
    const event = await jwt.verify(token, signingKey)

    return { type: event.type, data: event.data } // Assuming payload contains an eventType to switch on
  } catch (error) {
    return null
  }
}
