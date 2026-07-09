const crypto = require('crypto')

const base64UrlEncode = (value) => Buffer.from(value).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')

const base64UrlDecode = (value) => {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/')
    const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4)
    return Buffer.from(padded, 'base64').toString('utf8')
}

const parseExpiresIn = (expiresIn) => {
    if (typeof expiresIn === 'number') {
        return expiresIn
    }

    if (typeof expiresIn !== 'string') {
        return null
    }

    const match = expiresIn.trim().match(/^(\d+)([smhd])$/i)
    if (!match) {
        return null
    }

    const amount = Number(match[1])
    const unit = match[2].toLowerCase()
    const multiplier = {
        s: 1,
        m: 60,
        h: 60 * 60,
        d: 60 * 60 * 24,
    }[unit]

    return amount * multiplier
}

const signJwt = (payload, secret, options = {}) => {
    if (!secret) {
        throw new Error('JWT secret is missing.')
    }

    const header = { alg: 'HS256', typ: 'JWT' }
    const tokenPayload = { ...payload }
    const expiresIn = parseExpiresIn(options.expiresIn)

    if (expiresIn) {
        tokenPayload.exp = Math.floor(Date.now() / 1000) + expiresIn
    }

    const encodedHeader = base64UrlEncode(JSON.stringify(header))
    const encodedPayload = base64UrlEncode(JSON.stringify(tokenPayload))
    const data = `${encodedHeader}.${encodedPayload}`
    const signature = crypto
        .createHmac('sha256', secret)
        .update(data)
        .digest('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')

    return `${data}.${signature}`
}

const verifyJwt = (token, secret) => {
    if (!token) {
        throw new Error('Token missing.')
    }

    if (!secret) {
        throw new Error('JWT secret is missing.')
    }

    const parts = token.split('.')
    if (parts.length !== 3) {
        throw new Error('Invalid token.')
    }

    const [encodedHeader, encodedPayload, signature] = parts
    const data = `${encodedHeader}.${encodedPayload}`
    const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(data)
        .digest('base64')
        .replace(/=/g, '')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')

    const providedSignature = Buffer.from(signature)
    const expectedSignatureBuffer = Buffer.from(expectedSignature)

    if (providedSignature.length !== expectedSignatureBuffer.length || !crypto.timingSafeEqual(providedSignature, expectedSignatureBuffer)) {
        throw new Error('Unauthorized.')
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload))

    if (payload.exp && Date.now() >= payload.exp * 1000) {
        throw new Error('Token expired.')
    }

    return payload
}

module.exports = {
    signJwt,
    verifyJwt,
}
