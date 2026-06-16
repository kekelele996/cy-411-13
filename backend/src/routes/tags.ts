import { TagController } from '../controllers/tagController';
import { logTemplate } from '../utils/logger';

export const tagRoutes = [
  'GET /tags requireAuth',
  'POST /tags requireAuth audit',
  'PATCH /tags/:id requireAuth audit',
  'DELETE /tags/:id requireAuth audit'
];

logTemplate('info', 'TAG_ROUTES_REGISTERED');
export const tagRouteControllers = [TagController];
