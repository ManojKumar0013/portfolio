import { handleChat } from '../server/chat.js';

export default {
  fetch(request) {
    return handleChat(request, process.env, request.headers.get('x-vercel-forwarded-for') || 'unknown');
  },
};
