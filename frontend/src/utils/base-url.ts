// development only
export default process.env.EXPO_OS === 'web' ? 'http://localhost:3000' : 'http://10.0.2.2:3000';
export const wsUrl =  process.env.EXPO_OS === 'web' ? 'ws://localhost:3000' : 'ws://10.0.2.2:3000';