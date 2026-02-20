const { z } = require('zod');
const error = new z.ZodError([{ code: 'custom', path: [], message: 'test' }]);
console.log('Keys on ZodError instance:', Object.keys(error));
console.log('Has errors property?', 'errors' in error);
console.log('Has issues property?', 'issues' in error);
