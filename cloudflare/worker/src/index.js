/**
 * DoorSkill Cloudflare Worker Entrypoint (Free Tier Architecture)
 * - Verifies Firebase ID tokens on every protected endpoint
 * - Uses Firestore REST API via Service Account secrets
 * - Handles scheduled hourly competition rollups in a single cron trigger
 */

import { authenticateRequest } from './auth.js';
import { createFirestoreClient } from './firestore.js';
import {
  buildCorsHeaders,
  jsonResponse,
  errorResponse,
  checkRateLimit,
  parseJsonBody
} from './security.js';
import {
  handleStartTimedAttempt,
  handleSubmitTimedAttempt,
  handlePublishCompetitionResults,
  handleScheduledCompetitionRollup
} from './competitions.js';
import {
  handleEvaluatePracticalSubmission,
  handleCompleteTrainingModule
} from './training.js';
import {
  handleSubmitVerifiedFeedback,
  handleRecomputeTeacherScore
} from './teachers.js';
import { handleSendNotification } from './notifications.js';

const ROUTES = {
  '/api/startTimedAttempt': handleStartTimedAttempt,
  '/api/submitTimedAttempt': handleSubmitTimedAttempt,
  '/api/evaluatePracticalSubmission': handleEvaluatePracticalSubmission,
  '/api/completeTrainingModule': handleCompleteTrainingModule,
  '/api/submitVerifiedFeedback': handleSubmitVerifiedFeedback,
  '/api/recomputeTeacherScore': handleRecomputeTeacherScore,
  '/api/publishCompetitionResults': handlePublishCompetitionResults,
  '/api/sendNotification': handleSendNotification
};

export default {
  async fetch(request, env, ctx, deps = {}) {
    const cors = buildCorsHeaders(request, env);
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    if (url.pathname === '/health' || url.pathname === '/') {
      return jsonResponse({
        ok: true,
        service: 'doorskill-api',
        project: env.FIREBASE_PROJECT_ID || 'doorskill-beff1',
        tier: 'cloudflare-workers-free'
      }, 200, cors);
    }

    const handler = ROUTES[url.pathname];
    if (!handler) {
      return errorResponse('not-found', 'Endpoint not found.', 404, cors);
    }
    if (request.method !== 'POST') {
      return errorResponse('method-not-allowed', 'POST required.', 405, cors);
    }

    // Per-IP rate limit (free-tier protection: 60 req/min)
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    const ipLimit = checkRateLimit(`ip:${ip}`, 60, 60000);
    if (!ipLimit.allowed) {
      return errorResponse('resource-exhausted', 'Too many requests. Please slow down.', 429, cors);
    }

    try {
      const authUser = deps.authOverride
        ? await deps.authOverride(request, env)
        : await authenticateRequest(request, env);

      // Per-user rate limit (30 req/min)
      const userLimit = checkRateLimit(`uid:${authUser.uid}`, 30, 60000);
      if (!userLimit.allowed) {
        return errorResponse('resource-exhausted', 'User rate limit exceeded. Try again shortly.', 429, cors);
      }

      const body = await parseJsonBody(request);
      const fsClient = deps.fsClientOverride || createFirestoreClient(env);
      const result = await handler({ fsClient, uid: authUser.uid, authUser, body, env });
      return jsonResponse({ result }, 200, cors);
    } catch (err) {
      const status = err.status || 500;
      const code = err.code || 'internal';
      const message = err.message || 'Internal server error.';
      return errorResponse(code, message, status, cors);
    }
  },

  async scheduled(event, env, ctx) {
    const fsClient = createFirestoreClient(env);
    ctx.waitUntil(
      handleScheduledCompetitionRollup(fsClient).catch(err => {
        console.error('Scheduled competition rollup error:', err);
      })
    );
  }
};
