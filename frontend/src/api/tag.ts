import { Tag } from '../types/entities';
import { request } from '../utils/request';

export interface TagPayload {
  name: string;
  color?: string;
}

export function fetchTags(): Promise<Tag[]> {
  return request.get('/tags');
}

export function createTag(payload: TagPayload): Promise<{ tag: Tag }> {
  return request.post('/tags', payload);
}

export function updateTag(id: number, payload: Partial<TagPayload>): Promise<{ tag: Tag }> {
  return request.patch(`/tags/${id}`, payload);
}

export function deleteTag(id: number): Promise<{ message: string }> {
  return request.delete(`/tags/${id}`);
}
