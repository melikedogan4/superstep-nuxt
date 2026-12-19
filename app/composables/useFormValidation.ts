export interface ValidationResult {
  valid: boolean
  message: string
}

function result(valid: boolean, message: string): ValidationResult {
  return { valid, message }
}

export function useFormValidation() {
  function required(value: string, label = 'Bu alan'): ValidationResult {
    return value.trim()
      ? result(true, '')
      : result(false, `${label} zorunludur.`)
  }

  function email(value: string): ValidationResult {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    return result(valid, valid ? '' : 'Geçerli bir e-posta adresi girin.')
  }

  function phone(value: string): ValidationResult {
    const digits = value.replace(/\D/g, '')
    const valid = /^(?:90)?0?5\d{9}$/.test(digits)
    return result(valid, valid ? '' : 'Geçerli bir telefon numarası girin.')
  }

  function password(value: string): ValidationResult {
    const valid = value.length >= 6
    return result(valid, valid ? '' : 'Şifre en az 6 karakter olmalıdır.')
  }

  function cardNumber(value: string): ValidationResult {
    const digits = value.replace(/\D/g, '')
    const validLength = digits.length >= 13 && digits.length <= 19
    let sum = 0
    let shouldDouble = false

    for (let index = digits.length - 1; index >= 0; index -= 1) {
      let digit = Number(digits[index])
      if (shouldDouble) {
        digit *= 2
        if (digit > 9) digit -= 9
      }
      sum += digit
      shouldDouble = !shouldDouble
    }

    const valid = validLength && sum % 10 === 0
    return result(valid, valid ? '' : 'Geçerli bir kart numarası girin.')
  }

  function expiryDate(value: string): ValidationResult {
    const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim())
    if (!match) return result(false, 'Son kullanma tarihini AA/YY biçiminde girin.')

    const month = Number(match[1])
    const year = 2000 + Number(match[2])
    const now = new Date()
    const currentMonth = now.getFullYear() * 12 + now.getMonth()
    const expiryMonth = year * 12 + month - 1
    const valid = expiryMonth >= currentMonth
    return result(valid, valid ? '' : 'Kartın son kullanma tarihi geçmiş.')
  }

  function cvv(value: string): ValidationResult {
    const valid = /^\d{3,4}$/.test(value.trim())
    return result(valid, valid ? '' : 'CVV 3 veya 4 haneli olmalıdır.')
  }

  return { required, email, phone, password, cardNumber, expiryDate, cvv }
}