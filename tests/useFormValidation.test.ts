import { describe, expect, it } from 'vitest'
import { useFormValidation } from '../app/composables/useFormValidation'

describe('useFormValidation', () => {
  const { required, email, phone, password, cardNumber, expiryDate, cvv } = useFormValidation()

  it('required bos ve bosluklu alanlari reddeder', () => {
    expect(required('   ', 'Ad Soyad').valid).toBe(false)
    expect(required('Ay\u015Fe Y\u0131lmaz', 'Ad Soyad').valid).toBe(true)
  })

  it('email gecerli ve gecersiz adresleri ayirt eder', () => {
    expect(email('demo@superstep-test.com').valid).toBe(true)
    expect(email('gecersiz-eposta').valid).toBe(false)
    expect(email('test@alan').valid).toBe(false)
  })

  it('phone Turkiye cep telefonu bicimlerini dogrular', () => {
    expect(phone('0555 123 45 67').valid).toBe(true)
    expect(phone('+90 532 987 65 43').valid).toBe(true)
    expect(phone('5551234567').valid).toBe(true)
    expect(phone('0212 123 45 67').valid).toBe(false)
  })

  it('password en az 6 karakter sartini kontrol eder', () => {
    expect(password('12345').valid).toBe(false)
    expect(password('Test1234!').valid).toBe(true)
  })

  it('cardNumber Luhn algoritmasi ile gecerli karti onaylar', () => {
    expect(cardNumber('4242 4242 4242 4242').valid).toBe(true)
    expect(cardNumber('4242 4242 4242 4243').valid).toBe(false)
    expect(cardNumber('1234').valid).toBe(false)
  })

  it('expiryDate AA/YY formatini ve gecmis tarihleri kontrol eder', () => {
    expect(expiryDate('12/30').valid).toBe(true)
    expect(expiryDate('01/20').valid).toBe(false)
    expect(expiryDate('13/30').valid).toBe(false)
    expect(expiryDate('2030-12').valid).toBe(false)
  })

  it('cvv 3 veya 4 haneli sayilari kabul eder', () => {
    expect(cvv('123').valid).toBe(true)
    expect(cvv('1234').valid).toBe(true)
    expect(cvv('12').valid).toBe(false)
    expect(cvv('abc').valid).toBe(false)
  })
})
