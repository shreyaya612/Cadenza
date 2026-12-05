// One switch for the whole app. Mock by default.
// Real backend: create .env with  VITE_USE_MOCK=false  and  VITE_API_URL=http://localhost:5000
import * as mock from './mockApi.js'
import * as real from './realApi.js'

const api = import.meta.env.VITE_USE_MOCK === 'false' ? real : mock

export const predict = api.predict
export const convert = api.convert
export const synthesize = api.synthesize