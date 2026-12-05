function greet(name) {
if (typeof name !== 'string' || name.trim() === '') {
return 'Youssef Kallel'
}
return `Hello ${name.trim()}!`
}
module.exports = { greet }