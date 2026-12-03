describe('index.js', () => {
it('greet function returns Hello worlds!', () => {
const greet = require('../src/index')
expect(greet()).toBe('Hello world!')
})
})
